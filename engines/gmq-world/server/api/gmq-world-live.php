<?php
/* [server 0.4] Live battles between classmates: two children, two iPads, one battle. The server loads this file; it is never opened by itself.
   [Source: Marc, 29 November 2026, decision 1: "Live battles between classmates: go, the practice deck first; 1 minute to choose; a child who
   leaves: the computer flies their ship"; a live battle uses one battle from the same count (decision 4).]
   The battle itself runs on both iPads at once (lockstep: the battle thread's GMQBattle, proposals/GMQ_Card_Battle_Live_v1_2026-11-28.md
   sections 10 and 12). The server keeps the order of the choices, the clock, who is away, and the result. It never plays the battle.
   - The battle room (the Launch Bay): who is here now, invites (60 seconds), a yes starts the battle and uses one battle from each child.
   - The battle: seat 0 is the child who invited, seat 1 the child who said yes. Both iPads poll about every second and send the step their
     engine waits on. A move is { n, round, seat, kind: 'card' | 'choice', value }; the server takes move n only from its own seat, in order.
     Moves are numbered from the piece's first number, 0 or 1 (the battle's `base`, taken from the first step an iPad reports or sends, then
     kept): move n follows the moves before it. The piece and the server once changed their count at the same moment, so the server now follows
     either. `seen` is how many moves an iPad holds.
   - The clock: 60 seconds from the first report that step n is waited on. Then the server writes { n, round, seat, timeout: true }, and both
     iPads let the computer make that one choice (the computer rolls dice, so the two iPads must do it at the same step).
   - Away: a seat that has not polled for 20 seconds, or that left. Its choices time out at once, so the other child never waits a minute each.
   - Out of step: two iPads that report different seats or rounds for one step. The battle stops and does not count: both get their battle back.
   - The end: both iPads report the winner (0, 1, or -1 for a tie). The same: over. Different: disputed (the Desk shows it). One iPad only, the other away a minute: that one.
   - Nothing is at stake: the practice deck, always friendly. Not finished in 30 minutes: unfinished.
   - [0.4.3, 5 December; Marc: "the battles are not ending automatically as soon as the student's iPad goes off, they leave"] A battle is brought up
     to now wherever its status is read (the room, every classmate's tile, invite, invite_answer), not only when one of its own iPads asks. It ends
     at once when it cannot go on [Proposal, the main thread's]: one iPad reported the end and the other seat is away or left (that one result);
     both seats left, or both away longer than 'live_gone' (2 minutes): unfinished. A seat that left or reported the end is free at once (the
     computer still flies a ship that left). A child whose battle ended while their iPad was off is told once (the room's `ended`).
   - [friendly, 30 November] kind 'friendly' (deck 'own'): each child's own ship and cards, from the server's saved games (liveOwnSeat); nothing is won or lost.
   Files: data/live/CLASS/room.json (who is here, invites), data/live/CLASS/b-ID.json (one battle), data/live/CLASS/log-YYYY-MM.jsonl (the Desk). */

function liveCfg(string $k, float $def): float { global $CONFIG; return max(0.05, (float)($CONFIG[$k] ?? $def)); }
function liveDir(string $code): string { global $DATA; $d = "$DATA/live/" . slug($code, 12); if (!is_dir($d)) @mkdir($d, 0770, true); return $d; }
function roomPath(string $code): string { return liveDir($code) . '/room.json'; }
function livePath(string $code, string $b): string { return liveDir($code) . '/b-' . slug($b, 24) . '.json'; }
function roomLock(string $code): string { return 'room-' . slug($code, 12); }
function liveLock(string $code, string $b): string { return 'live-' . slug($code, 12) . '-' . slug($b, 24); }
function liveOn(array $class): bool { return ($class['live'] ?? 'on') !== 'off'; }
// Names on a saved match belong to the teacher's record. Apply today's class
// setting again on every response, including resumed matches and move errors.
function liveRecordName(array $s): array {
    return ['cadet' => 'Cadet ' . (string)$s['name'], 'ship' => (string)($s['ship']['name'] ?? '')];
}
function liveDisplay(array $name, array $class): array {
    $show = $class['show'] ?? 'cadet';
    // The room and the battle engine use 'cadet' as their primary display label.
    if ($show === 'ship') return ['cadet' => ($name['ship'] ?? '') !== '' ? $name['ship'] : 'A classmate', 'ship' => ''];
    return ['cadet' => $name['cadet'], 'ship' => $show === 'first' ? '' : $name['ship']];
}
function liveVisible(array $s, array $class): bool {
    return ($class['show'] ?? 'cadet') !== 'ship' || ($s['ship']['name'] ?? '') !== '';
}
function liveName(array $s, array $class): array { return liveDisplay(liveRecordName($s), $class); }
function livePeer(array $b, int $seat, array $class): string {
    return liveDisplay($b['names'][1 - $seat], $class)['cadet'];
}
function liveHid(string $code, string $id): string { return substr(hash_hmac('sha256', "live/$code/$id", salt()), 0, 12); }
function liveLeft(array $s): int { return battleCount($s['state'] ?? null, (int)($s['live_used'] ?? 0))['left']; }
/* [friendly] Marc, 30 November: "battling their own friends with their own ships for fun". A friendly battle: each child flies their own ship (part cards,
   lasting upgrades) with their own cards; nothing is won or lost. [Proposal, 30 November] It opened once both children had their own ship. [Source: Marc, 5 December] Now once ONE of them has (all 15 station tasks done); the other flies the station's practice ship (liveSeat)
   (the game's TASKS ids, in the saved game's done). The cards come from the server's own copy of each saved game, never from the request; the Spy and the
   part kinds a child chose (kept on their iPad) are kept only if they own that Spy (the battle builds the ship only from part cards they own). */
const STATION_TASKS = ['battle', 'grid', 'calib', 'core', 'species', 'starmap', 'drones', 'racks', 'target', 'fuel', 'hop', 'cargo', 'board', 'alloc', 'blocks'];
function stationDone(array $s): bool { $d = is_array($s['state']['done'] ?? null) ? $s['state']['done'] : []; foreach (STATION_TASKS as $t) if (empty($d[$t])) return false; return true; }
function liveKind($k): string { return $k === 'friendly' ? 'friendly' : 'practice'; }
/* what a child sends with a friendly invite or its yes: { spy, kinds } (their own choices from the training screen), cleaned */
function livePrefs($p): array { $p = is_array($p) ? $p : []; $spy = is_string($p['spy'] ?? null) ? substr(preg_replace('/[^A-Za-z0-9_\-]/', '', $p['spy']) ?? '', 0, 12) : '';
    $kinds = []; if (is_array($p['kinds'] ?? null)) foreach (array_slice(array_values($p['kinds']), 0, 5) as $k) $kinds[] = in_array($k, ['standard', 'guardian', 'striker', 'lucky'], true) ? $k : 'standard';
    return ['spy' => $spy, 'kinds' => count($kinds) === 5 ? $kinds : []]; }
/* one seat of a friendly battle: the cards the server holds (catalogue ids: battle cards, upgrades, part cards; a card owned twice is in twice),
   the starter pack's seed (borrowed cards), the Spy if owned, the part kinds (the battle keeps a kind only if a part card of it is owned) */
function liveOwnSeat(array $s, array $prefs): array {
    $ids = []; foreach (cardsOf($s['state'] ?? null) as $c) { $k = known($c); if ($k !== null) $ids[] = $k['id']; }
    $spy = ''; if ($prefs['spy'] !== '' && in_array($prefs['spy'], $ids, true)) { $e = catalogue()['id'][$prefs['spy']] ?? null; if ($e && $e['type'] === 'spy') $spy = $prefs['spy']; }
    $pack = is_int($s['state']['packSeed'] ?? null) ? abs((int)$s['state']['packSeed']) : 0; if ($pack < 1) $pack = 1 + (int)(hexdec(substr(hash('sha256', (string)$s['id']), 0, 7)) % 2147483000);
    $seat = ['cards' => $ids, 'pack' => $pack, 'spy' => $spy !== '' ? $spy : null, 'kinds' => $prefs['kinds']];
    if (friendlyShipOn()) { $ship = stationShip($s); if ($ship) $seat['ship'] = $ship; }      // the station ship, when the flag is on
    return $seat;
}
/* [0.4.3] a seat of a friendly battle: the child's own ship and cards (liveOwnSeat) once all 15 station tasks are done; before that, the station's practice
   ship (five Standard parts, the practice deck: the piece builds it from { practice: true }). Decided from the server's copy, never from the iPad. */
function liveSeat(array $s, array $prefs): array { return stationDone($s) ? liveOwnSeat($s, $prefs) : ['practice' => true]; }
/* [friendly] The ship a child fitted at the station (the Lucky Draw: S.pv[part].i is the tier, 0 red .. 3 gold), as five battle parts. Sent with every friendly
   battle [Source: Marc, 30 November, decision 10: "Once they finish the KIS space station initial quests they should have their own ship that they battle with."]; $CONFIG['friendly_ship'] => false turns it off.
   The numbers are the game's PVER table, copied here (checks/friendly_ship_table_check.js compares the two), so a page cannot claim a better ship.
   [6 December] They are the battle's numbers (one set everywhere: the station shows them, the battle flies them as they are). [124.15] Marc's option (d): four HP numbers moved so the four levels rise. [124.16] Pulsar Phaser 9/10 (Marc): no single Spy can take a fitted Weapons.
   Off, or a ship not fully fitted: the battle uses the child's part cards, as before. */
const STATION_PVER = [
    'Engine Core' => [['Neutron Reactor', 23, 0], ['Standard Reactor', 20, 5], ['Quantum Reactor', 18, 10], ['Stellar Reactor', 40, 5]],
    'Navigation' => [['Astrolabe Navigator', 5, 5], ['Standard Navigator', 15, 5], ['Celestial Cartographer', 25, 0], ['Cosmic Navigator', 20, 10]],
    'Shield' => [['Quantum Deflector', 25, 5], ['Standard Shield', 30, 5], ['Neutron Wall', 40, 5], ['Nova Shield', 50, 10]],
    'Weapons' => [['Pulsar Phaser', 9, 10], ['Standard Arsenal', 10, 10], ['Proton Launcher', 15, 10], ['Supernova Arsenal', 15, 20]],
    'Power' => [['Proton Generator', 28, 0], ['Standard Battery', 25, 5], ['Quantum Dynamo', 30, 10], ['Galaxy Battery', 40, 10]]];
const STATION_PTIER = [['red', '#ff5a4d'], ['green', '#3fd06a'], ['light blue', '#7fd3ff'], ['gold', '#ffd25e']];
function friendlyShipOn(): bool { global $CONFIG; return !array_key_exists('friendly_ship', $CONFIG) || !empty($CONFIG['friendly_ship']); }      // Marc, 30 November: yes (on by default; 'friendly_ship' => false turns it off)
function stationShip(array $s): ?array {
    $pv = is_array($s['state']['pv'] ?? null) ? $s['state']['pv'] : []; $out = [];
    foreach (STATION_PVER as $part => $vers) { $i = $pv[$part]['i'] ?? null; if (!is_int($i) || $i < 0 || $i > 3) return null;
        $out[] = ['part' => $part, 'name' => $vers[$i][0], 'hp' => $vers[$i][1], 'ap' => $vers[$i][2], 'tier' => STATION_PTIER[$i][0], 'colour' => STATION_PTIER[$i][1]]; }
    return $out;
}
function cardsVersion(): string { static $v = null; if ($v !== null) return $v; global $CONFIG;
    $f = (string)($CONFIG['cards_file'] ?? (__DIR__ . '/cards.json')); $d = is_file($f) ? json_decode((string)@file_get_contents($f), true) : null; return $v = is_array($d) ? (string)($d['version'] ?? '') : ''; }
function liveLog(string $code, array $b): void {
    $row = ['id' => $b['id'], 'seats' => $b['seats'], 'names' => $b['names'], 'deck' => $b['deck'], 'kind' => (string)($b['kind'] ?? 'practice'), 'started' => $b['started'], 'ended' => $b['ended'] ?? date('c'),
        'status' => $b['status'], 'moves' => count($b['moves']), 'timeouts' => count(array_filter($b['moves'], static function ($m) { return !empty($m['timeout']); })),
        'result' => $b['result'] ?? null, 'reports' => $b['reports'], 'refund' => !empty($b['refund'])];
    $j = jencode($row); if ($j !== false) @file_put_contents(liveDir($code) . '/log-' . date('Y-m') . '.jsonl', $j . "\n", FILE_APPEND | LOCK_EX);
}
/* The battle has ended (over, disputed, broken, unfinished): log it once; a broken battle gives both children their battle back. */
function liveClose(string $code, array &$b, string $status): void {
    if ($b['status'] !== 'on') return; $b['status'] = $status; $b['ended'] = date('c');
    if ($status === 'broken') { $b['refund'] = true;
        foreach ($b['seats'] as $sid) withLocks([cadetLock($code, $sid)], static function () use ($code, $sid) { $p = studentPath($code, $sid); $s = readJson($p); if ($s) { $s['live_used'] = max(0, (int)($s['live_used'] ?? 0) - 1); writeJson($p, $s); } }); }
    liveLog($code, $b);
}
/* Bring a battle up to now: the 30-minute end, the clock, away seats, a lone result. Called under the battle's lock, at every poll and move. */
function liveTick(string $code, array &$b): void {
    if ($b['status'] !== 'on') return; $now = microtime(true);
    if ($now - $b['t0'] > liveCfg('live_minutes', 30) * 60) { liveClose($code, $b, 'unfinished'); return; }
    $away = liveAway($b, $now);
    $r = $b['reports']; $have = array_values(array_filter([0, 1], static function ($i) use ($r) { return $r[$i] !== null; }));
    if (count($have) === 2) { $same = $r[0]['winner'] === $r[1]['winner']; if ($same) $b['result'] = ['winner' => $r[0]['winner'], 'rounds' => $r[0]['rounds']]; liveClose($code, $b, $same ? 'over' : 'disputed'); return; }
    if (count($have) === 1) { $i = $have[0]; $o = 1 - $i;
        if ($away[$o]) { $b['result'] = ['winner' => $r[$i]['winner'], 'rounds' => $r[$i]['rounds'], 'one_side' => true]; liveClose($code, $b, 'over'); }      // [0.4.3] at once (it waited 60 seconds more)
        return; }
    /* [0.4.3] nobody can go on: both left, or both iPads silent longer than 'live_gone' (a Wi-Fi blip of a few seconds is not this) */
    $gone = liveCfg('live_gone', 120); $off = static function (int $i) use ($b, $now, $gone) { return !empty($b['left'][$i]) || $now - (float)$b['seen'][$i] > $gone; };
    if ($off(0) && $off(1)) { liveClose($code, $b, 'unfinished'); return; }
    if (!isset($b['base'])) return; $n = count($b['moves']) + (int)$b['base']; $w = liveWaitFor($b, $n); if ($w === null) return;      // the next move's number
    $start = (float)($b['clock'][(string)$n] ?? $now);
    if ($away[$w['seat']] || $now - $start >= liveCfg('live_seconds', 60) + 2) {
        $b['moves'][] = ['n' => $n, 'round' => $w['round'], 'seat' => $w['seat'], 'timeout' => true]; $b['times'][] = $now;
    }
}
/* [0.4.3] Read a battle and bring it up to now under its lock; written back only if something changed. Never call it while a cadet's lock is held
   (liveClose takes the cadets' locks for a broken battle). Null when there is no such battle. */
function liveFresh(string $code, string $bid): ?array {
    if ($bid === '') return null;
    return withLocks([liveLock($code, $bid)], static function () use ($code, $bid) { $p = livePath($code, $bid); $b = readJson($p); if (!$b) return null;
        if ($b['status'] === 'on') { $was = jencode($b); liveTick($code, $b); if (jencode($b) !== $was) writeJson($p, $b); } return $b; });
}
/* [0.4.3] Is this child still in this battle? It is on, and they have neither left it nor reported its end. */
function liveIn(?array $b, string $id): bool {
    if (!$b || $b['status'] !== 'on') return false; $seat = array_search($id, $b['seats'], true); if ($seat === false) return false;
    return empty($b['left'][$seat]) && ($b['reports'][$seat] ?? null) === null;
}
/* [0.4.3] A battle that ended while this child's iPad was off (they neither saw the end nor left it): one plain sentence, once. */
function liveEndedWords(array $b, int $seat, array $class): string {
    $foe = livePeer($b, $seat, $class); $st = (string)$b['status']; $w = $b['result']['winner'] ?? null;
    $more = $st === 'broken' ? 'It went out of step, so it does not count, and you get your battle back.'
        : ($st === 'over' && $w === $seat ? 'The computer flew your ship, and your ship won.'
        : ($st === 'over' && $w === 1 - $seat ? "$foe won." : ($st === 'over' && $w === -1 ? 'Nobody won.' : 'It did not finish, so nobody won.')));
    return "Your battle with $foe ended while you were away. $more";
}
function liveAway(array $b, float $now): array { $a = []; foreach ([0, 1] as $i) $a[$i] = !empty($b['left'][$i]) || $now - (float)$b['seen'][$i] > liveCfg('live_away', 20); return $a; }
/* The step both iPads say is next: { seat, round } for move n, or null when no iPad waits on it. */
function liveWaitFor(array $b, int $n): ?array { foreach ([0, 1] as $i) { $w = $b['wait'][$i]; if (is_array($w) && (int)$w['n'] === $n) return ['seat' => (int)$w['seat'], 'round' => (int)$w['round']]; } return null; }
function liveView(array $b, int $seat, int $seen, array $class): array {
    $now = microtime(true); $n = count($b['moves']) + (int)($b['base'] ?? 0); $w = $b['status'] === 'on' && isset($b['base']) ? liveWaitFor($b, $n) : null; $away = liveAway($b, $now);
    $clock = null; if ($w) { $start = (float)($b['clock'][(string)$n] ?? $now); $clock = ['n' => $n, 'seat' => $w['seat'], 'left_ms' => $away[$w['seat']] ? 0 : max(0, (int)round((liveCfg('live_seconds', 60) - ($now - $start)) * 1000))]; }
    /* the piece knows 'on', 'over' and 'broken' [battle thread, 29 November]: a battle that ended any other way (disputed, unfinished) is 'over'
       to the iPad, which then says "This battle has ended ... Nothing moves." `ended` keeps the exact word; the Desk has its own list. */
    $st = (string)$b['status'];
    return ['ok' => true, 'battle' => $b['id'], 'status' => in_array($st, ['on', 'broken'], true) ? $st : 'over', 'ended' => $st === 'on' ? null : $st, 'seat' => $seat, 'seed' => $b['seed'], 'deck' => $b['deck'], 'kind' => (string)($b['kind'] ?? 'practice'), 'own' => $b['own'] ?? null, 'cards_version' => $b['cards_version'],
        'names' => [liveDisplay($b['names'][0], $class), liveDisplay($b['names'][1], $class)], 'seconds' => (int)round(liveCfg('live_seconds', 60)), 'moves' => array_values(array_slice($b['moves'], max(0, $seen))), 'count' => count($b['moves']),
        'clock' => $clock, 'away' => [$away[0], $away[1]], 'result' => $b['result'] ?? null];
}
function liveGet(string $code, string $id, string $bid, bool $write, callable $fn) {
    return withLocks([liveLock($code, $bid)], static function () use ($code, $id, $bid, $write, $fn) {
        $p = livePath($code, $bid); $b = readJson($p); if (!$b) fail('There is no such battle.', 404);
        $seat = array_search($id, $b['seats'], true); if ($seat === false) fail('That is not your battle.', 403);
        $r = $fn($b, (int)$seat); if ($write) writeJson($p, $b); return $r;
    });
}

function liveAction(string $action, array $in, string $code, string $id, array $class): void {
    global $DATA; $now = microtime(true);
    if ($action === 'room') {
        $me = needStudent();
        if (!liveOn($class)) {
            $bc = battleCount($me['state'] ?? null, (int)($me['live_used'] ?? 0));
            out(['ok' => true, 'live' => false, 'show' => $class['show'] ?? 'cadet', 'here' => [], 'invites' => [], 'sent' => null, 'answer' => null,
                'battle' => null, 'ended' => null, 'left' => $bc['left'], 'next' => $bc['next']]);
        }
        $visible = liveVisible($me, $class);
        $here = $visible && (!array_key_exists('here', $in) || !empty($in['here']));
        $room = withLocks([roomLock($code)], static function () use ($code, $id, $here, $now) {
            $r = readJson(roomPath($code)) ?? ['here' => [], 'invites' => []]; $r['here'] = (array)($r['here'] ?? []); $r['invites'] = (array)($r['invites'] ?? []);
            if ($here) $r['here'][$id] = $now; else unset($r['here'][$id]);
            foreach ($r['here'] as $k => $t) if ($now - (float)$t > 120) unset($r['here'][$k]);
            foreach ($r['invites'] as $k => $v) if ($now > (float)$v['ends'] + 30) unset($r['invites'][$k]);
            writeJson(roomPath($code), $r); return $r; });
        $mates = []; $byId = []; foreach (cadetsOf($code) as $s) if (liveVisible($s, $class)) $byId[$s['id']] = $s;
        foreach ($room['here'] as $sid => $t) { if ($sid === $id || !isset($byId[$sid]) || $now - (float)$t > liveCfg('room_seconds', 10)) continue; $s = $byId[$sid];
            $busy = !empty($s['live']) && liveIn(liveFresh($code, (string)$s['live']), $sid);          // [0.4.3] brought up to now: an ended battle is not "in a battle"
            $mates[] = ['id' => liveHid($code, $sid)] + liveName($s, $class) + ['busy' => $busy, 'own' => stationDone($s)]; }
        usort($mates, static function ($a, $b) { return strcmp($a['cadet'], $b['cadet']); });
        $invites = []; $sent = null; $answer = null;
        foreach ($room['invites'] as $iid => $v) {
            if (!$visible || (($v['where'] ?? '') === 'space' && ($class['near'] ?? 'off') !== 'on')) continue;
            $live = $now <= (float)$v['ends'];
            if ($v['to'] === $id && $live && ($v['status'] ?? 'open') === 'open' && isset($byId[$v['from']])) $invites[] = ['id' => $iid, 'from' => ['id' => liveHid($code, $v['from'])] + liveName($byId[$v['from']], $class) + ['own' => stationDone($byId[$v['from']])], 'deck' => liveKind($v['kind'] ?? '') === 'friendly' ? 'own' : 'practice', 'kind' => liveKind($v['kind'] ?? ''), 'ends_in' => (int)ceil((float)$v['ends'] - $now)];
            if ($v['from'] === $id) { if ($live && ($v['status'] ?? 'open') === 'open' && isset($byId[$v['to']])) $sent = ['id' => $iid, 'to' => ['id' => liveHid($code, $v['to'])] + liveName($byId[$v['to']], $class) + ['own' => stationDone($byId[$v['to']])], 'kind' => liveKind($v['kind'] ?? ''), 'ends_in' => (int)ceil((float)$v['ends'] - $now)];
                elseif (($v['status'] ?? '') === 'no' && isset($byId[$v['to']])) $answer = liveName($byId[$v['to']], $class)['cadet'] . ' said no thanks.';
                elseif (!$live && ($v['status'] ?? 'open') === 'open' && isset($byId[$v['to']])) $answer = liveName($byId[$v['to']], $class)['cadet'] . ' did not answer in time.'; }
        }
        $battle = null; $ended = null;
        if (!empty($me['live'])) { $bb = liveFresh($code, (string)$me['live']); $seat = $bb ? array_search($id, $bb['seats'], true) : false;
            if ($bb && $seat !== false && liveIn($bb, $id)) $battle = ['id' => $bb['id'], 'seat' => (int)$seat, 'with' => livePeer($bb, (int)$seat, $class)];
            /* [0.4.3] it ended while this child's iPad was off: say so once, then never again */
            elseif ($bb && $seat !== false && $bb['status'] !== 'on' && empty($bb['left'][$seat]) && ($bb['reports'][$seat] ?? null) === null && (string)($me['live_told'] ?? '') !== $bb['id']) {
                $told = withLocks([cadetLock($code, $id)], static function () use ($code, $id, $bb) { $p = studentPath($code, $id); $s = readJson($p);
                    if (!$s || (string)($s['live'] ?? '') !== $bb['id'] || (string)($s['live_told'] ?? '') === $bb['id']) return false; $s['live_told'] = $bb['id']; writeJson($p, $s); return true; });
                if ($told) $ended = liveEndedWords($bb, (int)$seat, $class); }
        }
        $bc = battleCount($me['state'] ?? null, (int)($me['live_used'] ?? 0));
        out(['ok' => true, 'live' => true, 'show' => $class['show'] ?? 'cadet', 'me' => liveName($me, $class) + ['own' => stationDone($me)], 'here' => $mates, 'invites' => $invites, 'sent' => $sent, 'answer' => $answer, 'battle' => $battle, 'ended' => $ended, 'left' => $bc['left'], 'next' => $bc['next']]);
    }
    if (!liveOn($class)) fail('Live battles are off for this class.', 403);
    if ($action === 'invite') {
        $to = null; foreach (cadetsOf($code) as $s) if (liveHid($code, $s['id']) === (string)($in['to'] ?? '')) $to = $s;
        if (!$to || $to['id'] === $id || !liveVisible($to, $class)) fail('That classmate is not here.', 404);
        $me = needStudent();
        if (!liveVisible($me, $class)) fail('Pick a ship name in My ship before you invite someone.', 409);
        if (liveLeft($me) < 1) fail('You have no battles left. ' . battleCount($me['state'] ?? null, (int)($me['live_used'] ?? 0))['next'], 403);
        if (liveLeft($to) < 1) fail(liveName($to, $class)['cadet'] . ' cannot battle now.', 409);
        $kind = liveKind($in['kind'] ?? 'practice'); $prefs = livePrefs($in['ship'] ?? null);
        /* [0.4.3; Source: Marc, 5 December: "open it so the students with their own ships can easily beat the students with the ships that are the default"]
           a friendly battle needs ONE of the two to have their own ship; a child without one flies the station's practice ship (liveSeat) */
        if ($kind === 'friendly') { if (catalogue()['n'] === 0) fail('Friendly battles need the card list on the server (api/cards.json).', 503);
            if (!stationDone($me) && !stationDone($to)) fail('A friendly battle needs one of you to have your own ship: all 15 station tasks done. Try a practice battle.', 409); }
        foreach ([$me, $to] as $s) if (!empty($s['live']) && liveIn(liveFresh($code, (string)$s['live']), $s['id'])) fail($s['id'] === $id ? 'You are in a battle already.' : liveName($to, $class)['cadet'] . ' is in a battle.', 409);      // [0.4.3] brought up to now
        /* [0.4.4] a battle asked for in space [Source: Marc, 6 December: "Meet in space. ... The card battle game. Always."]: both ships at the same galaxy, on the map, not busy;
           a "No thanks" stops the same classmate asking again for 5 minutes ('near_block'). In the battle room, as before: the classmate is in the room. */
        $space = ($in['from'] ?? '') === 'space'; if ($space) { require_once __DIR__ . '/gmq-world-near.php'; $why = nearCanMeet($code, $id, $to, $class, $now); if ($why !== '') fail($why, 409); }
        $iid = token(8);
        withLocks([roomLock($code)], static function () use ($code, $id, $to, $iid, $now, $kind, $prefs, $space, $class) {
            $r = readJson(roomPath($code)) ?? ['here' => [], 'invites' => []];
            if (!$space && $now - (float)($r['here'][$to['id']] ?? 0) > liveCfg('room_seconds', 10)) fail(liveName($to, $class)['cadet'] . ' is not in the battle room now.', 409);
            foreach ((array)($r['invites'] ?? []) as $k => $v) if ($v['from'] === $id) unset($r['invites'][$k]);          // one invite at a time: a new one replaces the old
            $r['invites'][$iid] = ['from' => $id, 'to' => $to['id'], 'at' => $now, 'ends' => $now + liveCfg('invite_seconds', 60), 'status' => 'open', 'kind' => $kind, 'prefs' => $prefs] + ($space ? ['where' => 'space'] : []);
            writeJson(roomPath($code), $r); });
        out(['ok' => true, 'invite' => ['id' => $iid, 'kind' => $kind, 'ends_in' => (int)round(liveCfg('invite_seconds', 60))]]);
    }
    if ($action === 'invite_cancel' || $action === 'invite_answer') {
        $iid = (string)($in['id'] ?? ''); $yes = $action === 'invite_answer' && !empty($in['yes']);
        $v = withLocks([roomLock($code)], static function () use ($code, $id, $iid, $action, $yes, $now) {
            $r = readJson(roomPath($code)) ?? ['here' => [], 'invites' => []]; $v = $r['invites'][$iid] ?? null;
            if (!$v || ($v['status'] ?? 'open') !== 'open' || ($action === 'invite_cancel' ? $v['from'] : $v['to']) !== $id) fail('That invite is not open now.', 409);
            if ($action === 'invite_answer' && $now > (float)$v['ends']) fail('That invite has run out of time.', 409);
            if ($action === 'invite_cancel') unset($r['invites'][$iid]); elseif (!$yes) { $r['invites'][$iid]['status'] = 'no'; $r['noes'] = (array)($r['noes'] ?? []); $r['noes'][$v['from'] . '>' . $id] = $now; foreach ($r['noes'] as $k => $t) if ($now - (float)$t > 600) unset($r['noes'][$k]); } else unset($r['invites'][$iid]);      // [0.4.4] when, for the 5 minutes
            writeJson(roomPath($code), $r); return $v; });
        if (!$yes) out(['ok' => true]);
        if (($v['where'] ?? '') === 'space' && ($class['near'] ?? 'off') !== 'on') fail('Seeing each other is off today.', 403);
        /* a yes: one battle from each child, then the battle */
        $a = $v['from']; $bseed = random_int(1, 2147483646); $bid = token(10); $names = []; $own = null;
        $kind = liveKind($v['kind'] ?? ''); $pa = livePrefs($v['prefs'] ?? null); $pb = livePrefs($in['ship'] ?? null);
        $fresh = []; foreach ([$a, $id] as $sid) { $s = readJson(studentPath($code, $sid)); if ($s && !empty($s['live'])) $fresh[$sid] = liveFresh($code, (string)$s['live']); }      // [0.4.3] up to now, before the cadets' locks
        $made = withLocks([cadetLock($code, $a), cadetLock($code, $id)], static function () use ($code, $a, $id, $bid, &$names, $kind, $pa, $pb, &$own, $class) {
            $s0 = readJson(studentPath($code, $a)); $s1 = readJson(studentPath($code, $id)); if (!$s0 || !$s1 || !liveVisible($s0, $class) || !liveVisible($s1, $class)) return 'gone';
            foreach ([[$a, $s0], [$id, $s1]] as [$sid, $s]) if (!empty($s['live']) && liveIn(readJson(livePath($code, (string)$s['live'])), $sid)) return 'busy';
            if (liveLeft($s0) < 1 || liveLeft($s1) < 1) return 'none';
            if ($kind === 'friendly') { if (!stationDone($s0) && !stationDone($s1)) return 'noship'; $own = [liveSeat($s0, $pa), liveSeat($s1, $pb)]; }   // both seats, from the saved games, before anything is used [0.4.3: one may be the practice ship]
            foreach ([[$a, &$s0], [$id, &$s1]] as $pair) { $pair[1]['live_used'] = (int)($pair[1]['live_used'] ?? 0) + 1; $pair[1]['live'] = $bid; writeJson(studentPath($code, $pair[0]), $pair[1]); }
            $names = [liveRecordName($s0), liveRecordName($s1)]; return 'ok'; });
        if ($made === 'gone') fail('That classmate is not in the class any more.', 409);
        if ($made === 'busy') fail('One of you is in a battle already.', 409);
        if ($made === 'none') fail('One of you has no battles left.', 409);
        if ($made === 'noship') fail('A friendly battle needs one of you to have your own ship: all 15 station tasks done.', 409);
        $b = ['id' => $bid, 'class' => $code, 'seats' => [$a, $id], 'names' => $names, 'seed' => $bseed, 'deck' => $kind === 'friendly' ? 'own' : 'practice', 'kind' => $kind, 'own' => $own, 'cards_version' => cardsVersion(),
            'started' => date('c'), 't0' => $now, 'status' => 'on', 'moves' => [], 'times' => [], 'seen' => [$now, $now], 'left' => [false, false], 'wait' => [null, null], 'clock' => [],
            'reports' => [null, null], 'result' => null];
        withLocks([liveLock($code, $bid)], static function () use ($code, $bid, $b) { writeJson(livePath($code, $bid), $b); });
        logLine("live battle $code/$bid: $a and $id");
        out(['ok' => true, 'battle' => ['id' => $bid, 'seat' => 1, 'kind' => $kind]]);
    }
    $bid = (string)($in['battle'] ?? ''); if ($bid === '') fail('Which battle?');
    if ($action === 'live') {
        $seen = max(0, (int)($in['seen'] ?? 0)); $wait = is_array($in['wait'] ?? null) ? $in['wait'] : null;
        out(liveGet($code, $id, $bid, true, static function (array &$b, int $seat) use ($code, $seen, $wait, $now, $class) {
            $b['seen'][$seat] = $now; $b['left'][$seat] = false;
            if ($b['status'] === 'on' && $wait !== null) {
                $w = ['n' => (int)($wait['n'] ?? -1), 'round' => (int)($wait['round'] ?? -1), 'seat' => (int)($wait['seat'] ?? -1)];
                if (!isset($b['base']) && !$b['moves'] && in_array($w['n'], [0, 1], true)) $b['base'] = $w['n'];          // the piece's first number fixes the count for this battle
                if (isset($b['base']) && $w['round'] >= 0 && in_array($w['seat'], [0, 1], true) && $w['n'] >= count($b['moves']) + (int)$b['base']) {
                    $b['wait'][$seat] = $w; if (!isset($b['clock'][(string)$w['n']])) $b['clock'][(string)$w['n']] = $now;
                    $o = $b['wait'][1 - $seat];
                    if (is_array($o) && (int)$o['n'] === $w['n'] && ((int)$o['seat'] !== $w['seat'] || (int)$o['round'] !== $w['round'])) liveClose($code, $b, 'broken');
                }
            }
            liveTick($code, $b); return liveView($b, $seat, $seen, $class);
        }));
    }
    if ($action === 'live_move') {
        $m = is_array($in['move'] ?? null) ? $in['move'] : []; $seen = max(0, (int)($in['seen'] ?? 0));
        [$code2, $res] = liveGet($code, $id, $bid, true, static function (array &$b, int $seat) use ($code, $m, $seen, $now, $class) {
            $b['seen'][$seat] = $now; $b['left'][$seat] = false; liveTick($code, $b);
            if ($b['status'] !== 'on') return [409, ['ok' => false, 'error' => 'This battle has ended.'] + liveView($b, $seat, $seen, $class)];
            if (!isset($b['base']) && !$b['moves'] && in_array((int)($m['n'] ?? -1), [0, 1], true)) $b['base'] = (int)$m['n'];
            $n = count($b['moves']) + (int)($b['base'] ?? 0); $kind = (string)($m['kind'] ?? '');      // the next move's number
            if ((int)($m['seat'] ?? -1) !== $seat) return [409, ['ok' => false, 'error' => 'A move must be your own.'] + liveView($b, $seat, $seen, $class)];
            if (!array_key_exists('n', $m) || (int)$m['n'] !== $n) return [409, ['ok' => false, 'error' => 'That move is not the next one.'] + liveView($b, $seat, $seen, $class)];
            $o = $b['wait'][1 - $seat]; if (is_array($o) && (int)$o['n'] === $n && (int)$o['seat'] !== $seat) return [409, ['ok' => false, 'error' => 'It is not your turn.'] + liveView($b, $seat, $seen, $class)];
            if (!in_array($kind, ['card', 'choice'], true) || !array_key_exists('value', $m)) return [400, ['ok' => false, 'error' => 'A move needs a kind and a value.']];
            $j = jencode($m['value']); if ($j === false || strlen($j) > 2000) return [400, ['ok' => false, 'error' => 'That move is too big.']];
            $b['moves'][] = ['n' => $n, 'round' => max(0, (int)($m['round'] ?? 0)), 'seat' => $seat, 'kind' => $kind, 'value' => $m['value']]; $b['times'][] = $now;
            return [200, liveView($b, $seat, $seen, $class)];
        }) + [null, null];
        out($res, $code2);
    }
    if ($action === 'live_leave') {
        out(liveGet($code, $id, $bid, true, static function (array &$b, int $seat) use ($code) {
            $b['left'][$seat] = true; if (!empty($b['left'][1 - $seat]) && $b['status'] === 'on') liveClose($code, $b, 'unfinished'); liveTick($code, $b);      // [0.4.3] the other away too: over now
            return ['ok' => true, 'status' => $b['status']]; }));
    }
    if ($action === 'live_end') {
        $r = is_array($in['result'] ?? null) ? $in['result'] : []; $win = $r['winner'] ?? null;
        if (!in_array($win, [0, 1, -1, null], true)) fail('A winner is 0, 1, -1 for a tie, or null when it is not known.');      // [battle thread, 29 November] a tie is a tie (Marc's rule)
        $rec = $r['rec'] ?? null; if ($rec !== null) { $j = jencode($rec); if ($j === false || strlen($j) > 300000) $rec = null; }
        out(liveGet($code, $id, $bid, true, static function (array &$b, int $seat) use ($code, $win, $r, $rec, $now) {
            $b['seen'][$seat] = $now;
            if ($b['status'] === 'on') { $b['reports'][$seat] = ['winner' => $win, 'rounds' => max(0, (int)($r['rounds'] ?? 0)), 'at' => $now]; if ($rec !== null && !isset($b['rec'])) $b['rec'] = $rec; liveTick($code, $b); }
            return ['ok' => true, 'status' => $b['status'], 'result' => $b['result'] ?? null]; }));
    }
    fail('Unknown action.', 404);
}

/* The Desk: every live battle this month and last, the newest first, with the battles still going. First names: for the teacher only. */
function teacherLive(string $code): void {
    $rows = [];
    foreach ([date('Y-m', strtotime('first day of last month')), date('Y-m')] as $m) { $f = liveDir($code) . "/log-$m.jsonl"; if (is_file($f)) foreach (file($f, FILE_IGNORE_NEW_LINES) ?: [] as $l) { $x = json_decode($l, true); if (is_array($x)) $rows[$x['id']] = $x; } }
    foreach (glob(liveDir($code) . '/b-*.json') ?: [] as $f) { $b = readJson($f); if (!$b || isset($rows[$b['id']])) continue;
        if ($b['status'] === 'on') withLocks([liveLock($code, $b['id'])], static function () use ($code, $f, &$b) { $b = readJson($f) ?? $b; liveTick($code, $b); writeJson($f, $b); });
        $rows[$b['id']] = ['id' => $b['id'], 'seats' => $b['seats'], 'names' => $b['names'], 'deck' => $b['deck'], 'started' => $b['started'], 'ended' => $b['ended'] ?? null, 'status' => $b['status'],
            'moves' => count($b['moves']), 'timeouts' => count(array_filter($b['moves'], static function ($m) { return !empty($m['timeout']); })), 'result' => $b['result'] ?? null, 'reports' => $b['reports'], 'refund' => !empty($b['refund'])]; }
    $rows = array_values($rows); usort($rows, static function ($a, $b) { return strcmp($b['started'], $a['started']); });
    $first = []; foreach (cadetsOf($code) as $s) $first[$s['id']] = $s['name'];
    foreach ($rows as &$r) { $r['first_names'] = [$first[$r['seats'][0]] ?? '(removed)', $first[$r['seats'][1]] ?? '(removed)']; unset($r['seats']); unset($r['reports']); } unset($r);
    out(['ok' => true, 'live' => array_slice($rows, 0, 200)]);
}
