<?php
// Private CLI adapter for the unmodified battle rules. No HTTP router, login or class data.
if (PHP_SAPI !== 'cli') exit(1);
[$file, $api, $DATA] = $argv;
$CONFIG = ['cards_file' => "$DATA/cards.json"];
require "$api/gmq-world-count.php";
require "$api/gmq-world-cardlist.php";
require "$api/gmq-world-live.php";
require "$api/gmq-world-cards.php";  // salt() for the opaque seat IDs

// classmates.py serializes entire calls per room, including joins and updates to both seats.
function withLocks($names, $fn) { return $fn(); }
function cadetLock($code, $id) { return $id; }
function logLine($text) {}
function slug($s, $limit) { return substr(preg_replace('/[^a-z0-9]/', '', strtolower($s)), 0, $limit); }
function token($bytes) { return bin2hex(random_bytes($bytes)); }
function jencode($d) { return json_encode($d, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR); }
function readJson($path) { return is_file($path) ? json_decode(file_get_contents($path), true, 512, JSON_THROW_ON_ERROR) : null; }
function writeJson($path, $d) {
    if (file_put_contents("$path.new", jencode($d)) === false || !rename("$path.new", $path)) exit(1);
}
function studentPath($code, $id) { global $DATA; return "$DATA/guests/" . slug($id, 20) . '.json'; }
function needStudent() { global $id; return readJson(studentPath('test', $id)); }
function cadetsOf($code) { global $DATA; return array_map('readJson', glob("$DATA/guests/*.json")); }
function cardsOf($state) { return $state['cards'] ?? []; }
function out($payload, $status = 200) {
    $me = needStudent();
    echo jencode($payload + ['http' => $status, 'liveUsed' => $me['live_used'] ?? 0]);
    exit;
}
function fail($error, $status = 400) { out(['ok'=>false, 'error'=>$error], $status); }

$request = json_decode(stream_get_contents(STDIN), true, 64, JSON_THROW_ON_ERROR);
if (!$request) {
    if (!catalogue()['n']) exit(1);
    echo '{}';
    exit;
}
$id = $request['id'];
$msg = $request['body'];
if ($msg['action'] === 'room') {
    // Synthetic identifiers stand in for job names and finds. No names, log text,
    // pupil saves, ship names, card-award reasons or other station data are needed.
    $p = $msg['progress'];
    $s = needStudent() ?? ['id'=>$id, 'name'=>$request['name'], 'live_used'=>max(0, (int)$p['used'])];
    $state = ['packSeed'=>(int)$p['seed'], 'done'=>[], 'pv'=>[], 'cards'=>[],
              'bat'=>['used'=>(int)$p['computer']], 'log'=>[], 'belt'=>['pass'=>[(int)$p['belts']]]];
    foreach (STATION_TASKS as $t) if (!empty($p['done'][$t])) $state['done'][$t] = true;
    foreach (STATION_PVER as $part=>$table) {
        $index = $p['parts'][$part] ?? null;
        if (is_int($index) && isset($table[$index])) $state['pv'][$part] = ['i'=>$index];
    }
    foreach ($p['cards'] as $card) {
        if (is_string($card) && isset(catalogue()['id'][$card])) $state['cards'][] = ['id'=>$card];
    }
    foreach (['jobs', 'quests'] as $k) {
        for ($i=0; $i<min(10000,(int)$p[$k]); ++$i) $state['log'][] = ['what'=>"$k$i", 'quest'=>$k==='quests'];
    }
    $s['state'] = $state;
    writeJson(studentPath('test', $id), $s);
}
liveAction($msg['action'], $msg, 'test', $id, ['live'=>'on']);
