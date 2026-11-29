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
   Files: data/live/CLASS/room.json (who is here, invites), data/live/CLASS/b-ID.json (one battle), data/live/CLASS/log-YYYY-MM.jsonl (the Desk). */

function liveCfg(string $k, float $def): float { global $CONFIG; return max(0.05, (float)($CONFIG[$k] ?? $def)); }
function liveDir(string $code): string { global $DATA; $d = "$DATA/live/" . slug($code, 12); if (!is_dir($d)) @mkdir($d, 0770, true); return $d; }
function roomPath(string $code): string { return liveDir($code) . '/room.json'; }
function livePath(string $code, string $b): string { return liveDir($code) . '/b-' . slug($b, 24) . '.json'; }
function roomLock(string $code): string { return 'room-' . slug($code, 12); }
function liveLock(string $code, string $b): string { return 'live-' . slug($code, 12) . '-' . slug($b, 24); }
function liveOn(array $class): bool { return ($class['live'] ?? 'on') !== 'off'; }
function liveName(array $s): array { return ['cadet' => 'Cadet ' . (string)$s['name'], 'ship' => (string)($s['ship']['name'] ?? '')]; }
function liveHid(string $code, string $id): string { return substr(hash_hmac('sha256', "live/$code/$id", salt()), 0, 12); }
function liveLeft(array $s): int { return battleCount($s['state'] ?? null, (int)($s['live_used'] ?? 0))['left']; }
function cardsVersion(): string { static $v = null; if ($v !== null) return $v; global $CONFIG;
    $f = (string)($CONFIG['cards_file'] ?? (__DIR__ . '/cards.json')); $d = is_file($f) ? json_decode((string)@file_get_contents($f), true) : null; return $v = is_array($d) ? (string)($d['version'] ?? '') : ''; }
function liveLog(string $code, array $b): void {
    $row = ['id' => $b['id'], 'seats' => $b['seats'], 'names' => $b['names'], 'deck' => $b['deck'], 'started' => $b['started'], 'ended' => $b['ended'] ?? date('c'),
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
        if ($away[$o] && $now - $r[$i]['at'] > liveCfg('live_seconds', 60)) { $b['result'] = ['winner' => $r[$i]['winner'], 'rounds' => $r[$i]['rounds'], 'one_side' => true]; liveClose($code, $b, 'over'); }
        return; }
    if (!isset($b['base'])) return; $n = count($b['moves']) + (int)$b['base']; $w = liveWaitFor($b, $n); if ($w === null) return;      // the next move's number
    $start = (float)($b['clock'][(string)$n] ?? $now);
    if ($away[$w['seat']] || $now - $start >= liveCfg('live_seconds', 60) + 2) {
        $b['moves'][] = ['n' => $n, 'round' => $w['round'], 'seat' => $w['seat'], 'timeout' => true]; $b['times'][] = $now;
    }
}
function liveAway(array $b, float $now): array { $a = []; foreach ([0, 1] as $i) $a[$i] = !empty($b['left'][$i]) || $now - (float)$b['seen'][$i] > liveCfg('live_away', 20); return $a; }
/* The step both iPads say is next: { seat, round } for move n, or null when no iPad waits on it. */
function liveWaitFor(array $b, int $n): ?array { foreach ([0, 1] as $i) { $w = $b['wait'][$i]; if (is_array($w) && (int)$w['n'] === $n) return ['seat' => (int)$w['seat'], 'round' => (int)$w['round']]; } return null; }
function liveView(array $b, int $seat, int $seen): array {
    $now = microtime(true); $n = count($b['moves']) + (int)($b['base'] ?? 0); $w = $b['status'] === 'on' && isset($b['base']) ? liveWaitFor($b, $n) : null; $away = liveAway($b, $now);
    $clock = null; if ($w) { $start = (float)($b['clock'][(string)$n] ?? $now); $clock = ['n' => $n, 'seat' => $w['seat'], 'left_ms' => $away[$w['seat']] ? 0 : max(0, (int)round((liveCfg('live_seconds', 60) - ($now - $start)) * 1000))]; }
    /* the piece knows 'on', 'over' and 'broken' [battle thread, 29 November]: a battle that ended any other way (disputed, unfinished) is 'over'
       to the iPad, which then says "This battle has ended ... Nothing moves." `ended` keeps the exact word; the Desk has its own list. */
    $st = (string)$b['status'];
    return ['ok' => true, 'battle' => $b['id'], 'status' => in_array($st, ['on', 'broken'], true) ? $st : 'over', 'ended' => $st === 'on' ? null : $st, 'seat' => $seat, 'seed' => $b['seed'], 'deck' => $b['deck'], 'cards_version' => $b['cards_version'],
        'names' => $b['names'], 'seconds' => (int)round(liveCfg('live_seconds', 60)), 'moves' => array_values(array_slice($b['moves'], max(0, $seen))), 'count' => count($b['moves']),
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
        $here = !array_key_exists('here', $in) || !empty($in['here']); $me = needStudent();
        $room = withLocks([roomLock($code)], static function () use ($code, $id, $here, $now) {
            $r = readJson(roomPath($code)) ?? ['here' => [], 'invites' => []]; $r['here'] = (array)($r['here'] ?? []); $r['invites'] = (array)($r['invites'] ?? []);
            if ($here) $r['here'][$id] = $now; else unset($r['here'][$id]);
            foreach ($r['here'] as $k => $t) if ($now - (float)$t > 120) unset($r['here'][$k]);
            foreach ($r['invites'] as $k => $v) if ($now > (float)$v['ends'] + 30) unset($r['invites'][$k]);
            writeJson(roomPath($code), $r); return $r; });
        $mates = []; $byId = []; foreach (cadetsOf($code) as $s) $byId[$s['id']] = $s;
        foreach ($room['here'] as $sid => $t) { if ($sid === $id || !isset($byId[$sid]) || $now - (float)$t > liveCfg('room_seconds', 10)) continue; $s = $byId[$sid];
            $busy = !empty($s['live']) && ($bb = readJson(livePath($code, (string)$s['live']))) && $bb['status'] === 'on';
            $mates[] = ['id' => liveHid($code, $sid)] + liveName($s) + ['busy' => $busy]; }
        usort($mates, static function ($a, $b) { return strcmp($a['cadet'], $b['cadet']); });
        $invites = []; $sent = null; $answer = null;
        foreach ($room['invites'] as $iid => $v) {
            $live = $now <= (float)$v['ends'];
            if ($v['to'] === $id && $live && ($v['status'] ?? 'open') === 'open' && isset($byId[$v['from']])) $invites[] = ['id' => $iid, 'from' => ['id' => liveHid($code, $v['from'])] + liveName($byId[$v['from']]), 'deck' => 'practice', 'ends_in' => (int)ceil((float)$v['ends'] - $now)];
            if ($v['from'] === $id) { if ($live && ($v['status'] ?? 'open') === 'open' && isset($byId[$v['to']])) $sent = ['id' => $iid, 'to' => ['id' => liveHid($code, $v['to'])] + liveName($byId[$v['to']]), 'ends_in' => (int)ceil((float)$v['ends'] - $now)];
                elseif (($v['status'] ?? '') === 'no' && isset($byId[$v['to']])) $answer = liveName($byId[$v['to']])['cadet'] . ' said no thanks.';
                elseif (!$live && ($v['status'] ?? 'open') === 'open' && isset($byId[$v['to']])) $answer = liveName($byId[$v['to']])['cadet'] . ' did not answer in time.'; }
        }
        $battle = null; if (!empty($me['live'])) { $bb = readJson(livePath($code, (string)$me['live'])); if ($bb && $bb['status'] === 'on') $battle = ['id' => $bb['id'], 'seat' => (int)array_search($id, $bb['seats'], true)]; }
        $bc = battleCount($me['state'] ?? null, (int)($me['live_used'] ?? 0));
        out(['ok' => true, 'live' => liveOn($class), 'me' => liveName($me), 'here' => $mates, 'invites' => $invites, 'sent' => $sent, 'answer' => $answer, 'battle' => $battle, 'left' => $bc['left'], 'next' => $bc['next']]);
    }
    if (!liveOn($class)) fail('Live battles are off for this class.', 403);
    if ($action === 'invite') {
        $to = null; foreach (cadetsOf($code) as $s) if (liveHid($code, $s['id']) === (string)($in['to'] ?? '')) $to = $s;
        if (!$to || $to['id'] === $id) fail('That classmate is not here.', 404);
        $me = needStudent(); if (liveLeft($me) < 1) fail('You have no battles left. ' . battleCount($me['state'] ?? null, (int)($me['live_used'] ?? 0))['next'], 403);
        if (liveLeft($to) < 1) fail(liveName($to)['cadet'] . ' cannot battle now.', 409);
        foreach ([$me, $to] as $s) if (!empty($s['live']) && ($bb = readJson(livePath($code, (string)$s['live']))) && $bb['status'] === 'on') fail($s['id'] === $id ? 'You are in a battle already.' : liveName($to)['cadet'] . ' is in a battle.', 409);
        $iid = token(8);
        withLocks([roomLock($code)], static function () use ($code, $id, $to, $iid, $now) {
            $r = readJson(roomPath($code)) ?? ['here' => [], 'invites' => []];
            if ($now - (float)($r['here'][$to['id']] ?? 0) > liveCfg('room_seconds', 10)) fail(liveName($to)['cadet'] . ' is not in the battle room now.', 409);
            foreach ((array)($r['invites'] ?? []) as $k => $v) if ($v['from'] === $id) unset($r['invites'][$k]);          // one invite at a time: a new one replaces the old
            $r['invites'][$iid] = ['from' => $id, 'to' => $to['id'], 'at' => $now, 'ends' => $now + liveCfg('invite_seconds', 60), 'status' => 'open'];
            writeJson(roomPath($code), $r); });
        out(['ok' => true, 'invite' => ['id' => $iid, 'ends_in' => (int)round(liveCfg('invite_seconds', 60))]]);
    }
    if ($action === 'invite_cancel' || $action === 'invite_answer') {
        $iid = (string)($in['id'] ?? ''); $yes = $action === 'invite_answer' && !empty($in['yes']);
        $v = withLocks([roomLock($code)], static function () use ($code, $id, $iid, $action, $yes, $now) {
            $r = readJson(roomPath($code)) ?? ['here' => [], 'invites' => []]; $v = $r['invites'][$iid] ?? null;
            if (!$v || ($v['status'] ?? 'open') !== 'open' || ($action === 'invite_cancel' ? $v['from'] : $v['to']) !== $id) fail('That invite is not open now.', 409);
            if ($action === 'invite_answer' && $now > (float)$v['ends']) fail('That invite has run out of time.', 409);
            if ($action === 'invite_cancel') unset($r['invites'][$iid]); elseif (!$yes) $r['invites'][$iid]['status'] = 'no'; else unset($r['invites'][$iid]);
            writeJson(roomPath($code), $r); return $v; });
        if (!$yes) out(['ok' => true]);
        /* a yes: one battle from each child, then the battle */
        $a = $v['from']; $bseed = random_int(1, 2147483646); $bid = token(10); $names = [];
        $made = withLocks([cadetLock($code, $a), cadetLock($code, $id)], static function () use ($code, $a, $id, $bid, &$names) {
            $s0 = readJson(studentPath($code, $a)); $s1 = readJson(studentPath($code, $id)); if (!$s0 || !$s1) return 'gone';
            foreach ([$s0, $s1] as $s) if (!empty($s['live']) && ($bb = readJson(livePath($code, (string)$s['live']))) && $bb['status'] === 'on') return 'busy';
            if (liveLeft($s0) < 1 || liveLeft($s1) < 1) return 'none';
            foreach ([[$a, &$s0], [$id, &$s1]] as $pair) { $pair[1]['live_used'] = (int)($pair[1]['live_used'] ?? 0) + 1; $pair[1]['live'] = $bid; writeJson(studentPath($code, $pair[0]), $pair[1]); }
            $names = [liveName($s0), liveName($s1)]; return 'ok'; });
        if ($made === 'gone') fail('That classmate is not in the class any more.', 409);
        if ($made === 'busy') fail('One of you is in a battle already.', 409);
        if ($made === 'none') fail('One of you has no battles left.', 409);
        $b = ['id' => $bid, 'class' => $code, 'seats' => [$a, $id], 'names' => $names, 'seed' => $bseed, 'deck' => 'practice', 'cards_version' => cardsVersion(),
            'started' => date('c'), 't0' => $now, 'status' => 'on', 'moves' => [], 'times' => [], 'seen' => [$now, $now], 'left' => [false, false], 'wait' => [null, null], 'clock' => [],
            'reports' => [null, null], 'result' => null];
        withLocks([liveLock($code, $bid)], static function () use ($code, $bid, $b) { writeJson(livePath($code, $bid), $b); });
        logLine("live battle $code/$bid: $a and $id");
        out(['ok' => true, 'battle' => ['id' => $bid, 'seat' => 1]]);
    }
    $bid = (string)($in['battle'] ?? ''); if ($bid === '') fail('Which battle?');
    if ($action === 'live') {
        $seen = max(0, (int)($in['seen'] ?? 0)); $wait = is_array($in['wait'] ?? null) ? $in['wait'] : null;
        out(liveGet($code, $id, $bid, true, static function (array &$b, int $seat) use ($code, $seen, $wait, $now) {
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
            liveTick($code, $b); return liveView($b, $seat, $seen);
        }));
    }
    if ($action === 'live_move') {
        $m = is_array($in['move'] ?? null) ? $in['move'] : []; $seen = max(0, (int)($in['seen'] ?? 0));
        [$code2, $res] = liveGet($code, $id, $bid, true, static function (array &$b, int $seat) use ($code, $m, $seen, $now) {
            $b['seen'][$seat] = $now; $b['left'][$seat] = false; liveTick($code, $b);
            if ($b['status'] !== 'on') return [409, ['ok' => false, 'error' => 'This battle has ended.'] + liveView($b, $seat, $seen)];
            if (!isset($b['base']) && !$b['moves'] && in_array((int)($m['n'] ?? -1), [0, 1], true)) $b['base'] = (int)$m['n'];
            $n = count($b['moves']) + (int)($b['base'] ?? 0); $kind = (string)($m['kind'] ?? '');      // the next move's number
            if ((int)($m['seat'] ?? -1) !== $seat) return [409, ['ok' => false, 'error' => 'A move must be your own.'] + liveView($b, $seat, $seen)];
            if (!array_key_exists('n', $m) || (int)$m['n'] !== $n) return [409, ['ok' => false, 'error' => 'That move is not the next one.'] + liveView($b, $seat, $seen)];
            $o = $b['wait'][1 - $seat]; if (is_array($o) && (int)$o['n'] === $n && (int)$o['seat'] !== $seat) return [409, ['ok' => false, 'error' => 'It is not your turn.'] + liveView($b, $seat, $seen)];
            if (!in_array($kind, ['card', 'choice'], true) || !array_key_exists('value', $m)) return [400, ['ok' => false, 'error' => 'A move needs a kind and a value.']];
            $j = jencode($m['value']); if ($j === false || strlen($j) > 2000) return [400, ['ok' => false, 'error' => 'That move is too big.']];
            $b['moves'][] = ['n' => $n, 'round' => max(0, (int)($m['round'] ?? 0)), 'seat' => $seat, 'kind' => $kind, 'value' => $m['value']]; $b['times'][] = $now;
            return [200, liveView($b, $seat, $seen)];
        }) + [null, null];
        out($res, $code2);
    }
    if ($action === 'live_leave') {
        out(liveGet($code, $id, $bid, true, static function (array &$b, int $seat) use ($code) {
            $b['left'][$seat] = true; if (!empty($b['left'][1 - $seat]) && $b['status'] === 'on') liveClose($code, $b, 'unfinished');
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
