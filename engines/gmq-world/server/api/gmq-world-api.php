<?php
/* =====================================================================
   GALAXY MATH QUEST - WORLD SERVER 0.4.6   (development candidate for a private test)

   What it does
     - remembers each cadet: a class code, a name and a 4-digit number open their own saved game on any device
     - keeps the teacher's codes for the real-life tasks on the server, not in the page
     - holds a new ship name until the teacher approves it
     - gives the teacher a view of the whole class, and copies of games that went back, to bring back
     - can pass what a cadet types to the AI, inside the constraint file, and checks the reply before a child sees it
     - (new in 0.2) a class card board, and battles against a classmate's saved deck, played by the computer.
       Both are OFF until the teacher turns them on. The battle's rules are Marc's: the server only keeps decks,
       picks the cards at stake, and moves cards after a battle.

   What changed from 0.1, and why  [found by checks/server_class_test.js: 14 pretend cadets, two iPads each]
     - every file is written whole, then swapped in, so nobody reads a half-written file
       (0.1 told a playing cadet "Please log in" 3 to 8 times in one test run, and the class view lost a cadet)
     - each cadet's file is locked while it is changed, so a code and a save at the same moment both stay
       (0.1 lost a passed real-life code in 1 or 2 of 14 cadets)
     - only the newest log in of a cadet may save their game. An older iPad that wakes up cannot write its
       old game over the newer one (0.1 did, for all 14 cadets)
     - log ins live in the data folder for a school day, not 24 minutes
     - a health check and a first-time setup, so the teacher password can be set without a command line

   What changed in 0.3 (26 November, night)
     - the server reads the battle thread's card list (api/cards.json, a copy of docs/battle/cards.json). A card's kind
       (common, rare, epic) comes from that list, never from the page; ship parts stay out of a deck; a card can be named
       by its id ("A01") or its name ("Spark Shot") and is the same card on the class card board
     - a test page for cards and battles (cards-test.html), for pretend cadets only, OFF until the teacher turns it on

   What it does not do yet
     - mark the maths. The page still does that.
     - check who won a battle. The page says so. A child with the know-how could claim a win. (See the report.)

   It is built like the Math Skills engine: PHP, flat JSON files, a session, and the AI key in api/config.php,
   which stays on the server and is never copied anywhere. It runs on PHP 7.4 or newer.

   One address, POST, JSON in and JSON out:  { "action": "...", ... }
   ===================================================================== */
declare(strict_types=1);
error_reporting(E_ALL); ini_set('display_errors', '0');

const VERSION = '0.4.6';
$CONFIG = file_exists(__DIR__ . '/config.php') ? (require __DIR__ . '/config.php') : [];
if (!is_array($CONFIG)) $CONFIG = [];
$DATA = rtrim((string)($CONFIG['data_dir'] ?? (__DIR__ . '/data')), '/');
const MAX_STATE_BYTES = 300000;
const MAX_TRIES = 5;            // wrong numbers before a cadet is locked out for a while (the Math Skills engine uses 5 too)
const LOCK_SECONDS = 600;
const DEFAULT_CODES = ['calib' => 805, 'starmap' => 314, 'target' => 936, 'alloc' => 446, 'choice' => 728];
const MAX_BACKUPS = 5;
define('BATTLE_MINUTES', max(0.05, (float)($CONFIG['battle_minutes'] ?? 20)));     // a battle not finished in this time ends with nothing moved  [pick]
const BATTLES_PER_HOUR = 6;     // a cadet may start this many battles in an hour  [pick]

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
/* Input made by hand (not by the game) can hold odd shapes; whatever goes wrong, the answer is plain JSON, never an empty page. Nothing is saved then. */
set_exception_handler(static function ($e) { if (!headers_sent()) http_response_code(500); echo '{"ok":false,"error":"The server could not answer that."}'; logLine('error ' . get_class($e) . ': ' . substr($e->getMessage(), 0, 160)); });
if (!empty($CONFIG['allow_origin'])) {                      // only needed when the page is served from another site
    header('Access-Control-Allow-Origin: ' . $CONFIG['allow_origin']);
    header('Access-Control-Allow-Credentials: true');
    header('Access-Control-Allow-Methods: POST, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type, X-GMQ-Session');
}
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') { exit; }
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') { out(['ok' => false, 'error' => 'Use POST.'], 405); }

/* ---------------------------------------------------------------- small tools */
/* JSON in and out. An empty object {} in a saved game must come back as {}: PHP would make it [], and the game then loses what it
   writes into it, such as a finished task (found by an independent review, 26 November; it was in 0.1 too). Text that is not
   proper UTF-8 is replaced, never allowed to make an answer or a file empty. */
function keepObjects($v) {
    if ($v instanceof stdClass) { $a = get_object_vars($v); if (!$a) return $v;                    // {} stays an object
        $list = array_keys($a) === range(0, count($a) - 1);                                              // {"0":..,"1":..} stays an object too
        foreach ($a as $k => $x) { if ($list) $v->{$k} = keepObjects($x); else $a[$k] = keepObjects($x); } return $list ? $v : $a; }
    if (is_array($v)) { foreach ($v as $k => $x) $v[$k] = keepObjects($x); return $v; }
    return $v;
}
function jdecode(string $t) { return keepObjects(json_decode($t, false, 512)); }
function jencode($d, int $flags = 0) { return json_encode($d, $flags | JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE); }
/* cut text to a number of bytes without breaking a letter in two */
function cut(string $t, int $n): string { $t = substr($t, 0, $n); for ($i = 0; $i < 4 && $t !== '' && @preg_match('//u', $t) !== 1; $i++) $t = substr($t, 0, -1); return $t; }
function out(array $a, int $code = 200): void { $j = jencode($a); if ($j === false) { $code = 500; $j = '{"ok":false,"error":"The server could not answer."}'; } http_response_code($code); echo $j; exit; }
function fail(string $msg, int $code = 400, array $more = []): void { out(['ok' => false, 'error' => $msg] + $more, $code); }
function slug(string $s, int $max = 24): string { return substr(preg_replace('/[^a-z0-9]+/', '-', strtolower(trim($s))) ?? '', 0, $max); }
function readJson(string $path): ?array { if (!is_file($path)) return null; $t = @file_get_contents($path); $d = jdecode($t === false ? '' : $t); return is_array($d) ? $d : null; }
/* The whole file is written beside the old one, then swapped in. A reader sees the old file or the new one, never half of one. */
function writeJson(string $path, array $d): void {
    $dir = dirname($path); if (!is_dir($dir) && !@mkdir($dir, 0770, true) && !is_dir($dir)) fail('The server could not save.', 500);
    $tmp = $path . '.' . bin2hex(random_bytes(4)) . '.tmp'; $j = jencode($d, JSON_PRETTY_PRINT); if ($j === false) fail('The server could not save.', 500);
    if (@file_put_contents($tmp, $j) === false || !@rename($tmp, $path)) { @unlink($tmp); fail('The server could not save.', 500); }
}
/* One lock file for each thing that is changed. Locks are always taken in the same (sorted) order, so two requests can never wait for each other for ever. */
function withLocks(array $names, callable $fn) {
    global $DATA; $names = array_values(array_unique($names)); sort($names); $held = [];
    if (!is_dir("$DATA/locks")) @mkdir("$DATA/locks", 0770, true);
    foreach ($names as $n) { $h = @fopen("$DATA/locks/" . preg_replace('/[^a-z0-9\-]/', '', $n) . '.lock', 'c'); if (!$h || !flock($h, LOCK_EX)) fail('The server is busy. Try again.', 503); $held[] = $h; }
    try { return $fn(); } finally { foreach ($held as $h) { flock($h, LOCK_UN); fclose($h); } }
}
function cadetLock(string $code, string $id): string { return 'cadet-' . slug($code, 12) . '-' . slug($id, 24); }
function classLock(string $code): string { return 'class-' . slug($code, 12); }
function claimLock(string $code): string { return 'claims-' . slug($code, 12); }
function claimPath(string $code): string { global $DATA; return "$DATA/claims/" . slug($code, 12) . '.json'; }
function classPath(string $code): string { global $DATA; return "$DATA/classes/" . slug($code, 12) . '.json'; }
function studentPath(string $code, string $id): string { global $DATA; return "$DATA/students/" . slug($code, 12) . '/' . slug($id, 24) . '.json'; }
function cadetsOf(string $code): array { global $DATA; $all = []; foreach (glob("$DATA/students/" . slug($code, 12) . '/*.json') ?: [] as $f) { $s = readJson($f); if ($s) $all[] = $s; } return $all; }
function logLine(string $what): void { global $DATA; @mkdir("$DATA/logs", 0770, true); @file_put_contents("$DATA/logs/" . date('Y-m') . '.log', date('c') . ' ' . $what . "\n", FILE_APPEND | LOCK_EX); }
function token(int $bytes = 8): string { return bin2hex(random_bytes($bytes)); }
/* The data folder should be outside the web folder. If it is inside, these two files keep it shut on servers that read them. The teacher's page checks it from outside. */
function guardData(): void {
    global $DATA; if (!is_dir($DATA)) @mkdir($DATA, 0770, true);
    if (is_dir($DATA) && !is_file("$DATA/.htaccess")) @file_put_contents("$DATA/.htaccess", "<IfModule mod_authz_core.c>\n  Require all denied\n</IfModule>\n<IfModule !mod_authz_core.c>\n  Deny from all\n</IfModule>\n");
    if (is_dir($DATA) && !is_file("$DATA/index.html")) @file_put_contents("$DATA/index.html", '');
}
guardData();

/* ---------------------------------------------------------------- log ins: kept in the data folder, for a school day */
$HOURS = max(1, min(24 * 30, (int)($CONFIG['session_hours'] ?? 10)));        // [pick] 10 hours: a cadet logs in once a school day
$SESS = "$DATA/sessions"; if (!is_dir($SESS)) @mkdir($SESS, 0700, true);
if (is_dir($SESS) && is_writable($SESS)) { session_save_path($SESS); ini_set('session.gc_probability', '1'); ini_set('session.gc_divisor', '100'); }
ini_set('session.gc_maxlifetime', (string)($HOURS * 3600)); ini_set('session.use_strict_mode', '1');
$https = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https');
$cpath = rtrim(str_replace('\\', '/', dirname((string)($_SERVER['SCRIPT_NAME'] ?? '/api/x.php'))), '/') . '/';       // the cookie belongs to this folder only, so a test folder and a class folder never share a log in
session_name('gmqworld');
/* A page on another site (the class link on GitHub Pages, with 'allow_origin' set) cannot keep the log-in cookie: Safari blocks a cookie
   from another site. So the log-in also travels as a token: join and t_login answer it as "session", and the page sends it back in
   the header X-GMQ-Session. Strict mode means only a log-in the server made can be used. */
$hdr = (string)($_SERVER['HTTP_X_GMQ_SESSION'] ?? '');
if ($hdr !== '' && preg_match('/^[A-Za-z0-9,-]{22,128}$/', $hdr)) { ini_set('session.use_cookies', '0'); session_id($hdr); }
/* [0.4.5] a call that carries the token uses only the token: no log-in cookie is read or sent. Before, PHP answered the game's call with a cookie
   for the cadet's log-in, and in the same browser it replaced the Desk's cookie (same name, same folder): the Desk then asked to log in again
   (Marc, 7 December: "it shows briefly like classes and then ... not the teacher password"). The game keeps working by its token. */
if (ini_get('session.use_cookies')) session_set_cookie_params(['lifetime' => $HOURS * 3600, 'path' => $cpath, 'secure' => $https, 'httponly' => true, 'samesite' => !empty($CONFIG['allow_origin']) && $https ? 'None' : 'Lax']);
session_start();

$raw = file_get_contents('php://input') ?: '';
if (strlen($raw) > MAX_STATE_BYTES + 20000) { out(['ok' => false, 'error' => 'Too big.'], 413); }
$in = jdecode($raw);
if (!is_array($in)) { out(['ok' => false, 'error' => 'Send JSON.'], 400); }
$action = (string)($in['action'] ?? '');

/* Kind words only. The same check as the page, so a changed page cannot get a rude name past it. */
function rude(string $t, bool $strict = false): bool {
    static $leet = ['0' => 'o', '1' => 'i', '3' => 'e', '4' => 'a', '5' => 's', '7' => 't', '8' => 'b', '@' => 'a', '$' => 's', '!' => 'i', '+' => 't', '|' => 'i'];
    static $any = '/(f+[uv]+c*k|f+c+k|p+h+u+c*k|s+h+[iy]+t|b+[iy]+t+c+h|b+[iy]+a+t+c+h|c+u+n+t|n+[iy]+g+g+[ae]|w+h+o+r+e|s+l+u+t|b+a+s+t+a+r+d|p+e+n+[iy]+s|v+a+g+[iy]+n|b+o+o+b|p+u+s+s+y|p+o+r+n|w+a+n+k|t+w+a+t|a+s+s+h+o+l+e|a+r+s+e+h+o+l+e|d+[iy]+c+k+h+e+a+d|(dumb|jack|bad|smart|kick|fat|butt|kiss)a+s+s|j+e+r+k+o+f|d+o+u+c+h+e|r+e+t+a+r+d|m+o+f+o|b+o+l+l+o+c+k|b+u+g+g+e+r|f+a+g+g|d+[iy]+l+d+o|b+u+t+t+h+o+l+e|b+u+t+t+h+e+a+d|p+o+o+p+h+e+a+d|b+u+l+l+s+h|s+h+[iy]+z|s+u+c+k+s|s+u+c+k+e+r)/';
    static $whole = ['ass', 'asses', 'arse', 'sex', 'sexy', 'cock', 'cocks', 'dick', 'dicks', 'damn', 'damned', 'dammit', 'crap', 'crappy', 'craps', 'piss', 'pissed', 'pissing', 'fag', 'fags', 'hell', 'butt', 'butts', 'bum', 'bums', 'booty', 'poo', 'poop', 'poops', 'poopy', 'pee', 'fart', 'farts', 'farty', 'tit', 'tits', 'titty', 'titties', 'prick', 'shag', 'hoe', 'hoes', 'turd', 'turds', 'wtf', 'stfu', 'omfg', 'lmfao', 'fml', 'fu', 'fk', 'fck', 'fuk', 'suck', 'stupid', 'idiot', 'idiots', 'dumb', 'dummy', 'loser', 'losers', 'ugly', 'moron', 'jerk', 'jerks', 'hate', 'bloody', 'bugger', 'git', 'nazi', 'kkk'];
    $bad = static function (string $w) use ($any, $whole): bool { return $w !== '' && (preg_match($any, $w) === 1 || in_array($w, $whole, true)); };
    $words = [];
    foreach (preg_split('/\s+/', strtolower(trim($t))) ?: [] as $w) { if ($w === '' || preg_match('/^[0-9]+$/', $w)) continue; $w = preg_replace('/[^a-z]/', '', strtr($w, $leet)) ?? ''; if ($w !== '') $words[] = $w; }
    foreach ($words as $w) if ($bad($w)) return true;
    $run = '';
    foreach (array_merge($words, ['']) as $w) { if (strlen($w) === 1) { $run .= $w; } else { if ($bad($run)) return true; $run = ''; } }
    return $strict && count($words) > 1 && $bad(implode('', $words));
}
/* A child's own first name (and, since the game's own check was eased the same night, a ship name). Two lists [review, 26 November]:
   - strong roots that are never part of a real name: refused inside any word (fucked, motherfucker, bullshit, smartass)
   - milder words: refused only as a whole word, with common endings (shit, shitty, pissed, crappy, dammit), so real names that hold
     the same letters are fine: Pornthip, Siriporn, Supaporn, Kanokporn, Shital, Harshit, Fukuda, Wankaew, Dickson, Assunta;
     and the nicknames Poo, Pee, Bum, Fu
   - a real name the check still refuses (Porn, Fuk, Dick, Nazy) can be allowed by the teacher for the class, on the Desk
   - two words are also read joined ("poop head"), but not a name and an initial ("Poo P"), which the wrong-number message invites */
function rudeName(string $t): bool {
    static $leet = ['0' => 'o', '1' => 'i', '3' => 'e', '4' => 'a', '5' => 's', '7' => 't', '8' => 'b', '@' => 'a', '$' => 's', '!' => 'i', '+' => 't', '|' => 'i'];
    static $root = '/(f+[uv]+c+k|p+h+u+c+k|m+o+t+h+e+r+f|b+[iy]+a*t+c+h|c+u+n+t|n+[iy]+g+g+(a|e+r)|w+h+o+r+e|s+l+u+t|b+a+s+t+a+r+d|p+u+s+s+y|t+w+a+t|r+e+t+a+r+d|d+[iy]+l+d+o|b+o+l+l+o+c+k|d+o+u+c+h+e|a+s+s+h+(o+l+e|a+t)|(s+m+a+r+t|b+a+d|j+a+c+k|d+u+m+b|f+a+t|k+i+c+k)a+s+s|(b+u+l+l|h+o+r+s+e|d+[iy]+p|c+h+i+c+k+e+n)s+h+[iy]+t|s+h+[iy]+t+(h+e+a+d|f+a+c+e)|d+[iy]+c+k+h+e+a+d|c+o+c+k+s+u+c+k|p+o+o+p+h+e+a+d|b+u+t+t+(h+e+a+d|h+o+l+e|f+a+c+e))/';
    static $word = '/^(s+h+[iy]+t+(s|e+d|t+y)?|p+[iy]+s+s+(e+d|e+s|i+n+g)?|j+e+r+k+(s|y)?|d+u+m+b+(o|e+r)?|t+u+r+d+s?|p+r+[iy]+c+k+s?|b+u+g+g+e+r+s?|c+r+a+p+(p+y|s)?|d+a+m+(n+(e+d)?|m+[iy]+t)|t+[iy]+t+(s|t+y|t+[iy]+e+s)?|c+u+m+s?|f+a+t+(s+o|t+y)|p+o+o+p+(s|y)?|a+s+s+(e+s)?|a+r+s+e|s+e+x+y?|p+o+r+n+o?|d+[iy]+c+k+s?|c+o+c+k+s?|b+o+o+b+s?|f+a+r+t+(s|y)?|h+e+l+l|s+u+c+k+(s|e+r|e+d)?|s+t+u+p+[iy]+d|[iy]+d+[iy]+o+t+s?|d+u+m+m+y|l+o+s+e+r+s?|u+g+l+y|m+o+r+o+n+s?|n+a+z+[iy]|k+k+k|w+t+f|s+t+f+u|p+h+u+k|f+u+k|f+c+k|m+o+f+o|p+e+n+[iy]+s|v+a+g+[iy]+n+a|s+e+x)$/';
    $bad = static function (string $w) use ($root, $word): bool { return $w !== '' && (preg_match($root, $w) === 1 || preg_match($word, $w) === 1); };
    $words = [];
    foreach (preg_split('/\s+/', strtolower(trim($t))) ?: [] as $w) { $w = preg_replace('/[^a-z]/', '', strtr($w, $leet)) ?? ''; if ($w !== '') $words[] = $w; }
    foreach ($words as $w) if ($bad($w)) return true;
    $run = ''; foreach (array_merge($words, ['']) as $w) { if (strlen($w) === 1) $run .= $w; else { if (strlen($run) > 1 && $bad($run)) return true; $run = ''; } }   // f u c k
    $long = array_values(array_filter($words, static function ($w) { return strlen($w) > 1; }));
    return count($long) > 1 && count($long) === count($words) && $bad(implode('', $long));                                        // poop head (not "Poo P")
}
function cleanName(string $s, int $max): string { $s = trim(preg_replace('/\s+/', ' ', preg_replace('/[^A-Za-z0-9 ]/', '', $s) ?? '') ?? ''); return substr(ucwords(strtolower($s)), 0, $max); }

require __DIR__ . '/gmq-world-cardlist.php';                   // the card list, and the starter pack rule
require __DIR__ . '/gmq-world-shipnames.php';                  // [0.4] ship names, picked from a list
require __DIR__ . '/gmq-world-count.php';                      // [0.4] how many battles a cadet has (Marc's decision 5)
function shipLock(string $code): string { return 'ships-' . slug($code, 12); }
/* The ship names classmates already fly (lower case), so two cadets in a class never share one. */
function takenShips(string $code, string $except): array { $t = []; foreach (cadetsOf($code) as $c) { $n = (string)($c['ship']['name'] ?? ''); if ($n !== '' && ($c['id'] ?? '') !== $except) $t[] = strtolower($n); } return $t; }
/* [0.4] Paint a name from the list on a cadet's ship, at once: no waiting for the teacher. A name a classmate took a moment ago is refused, with three others. */
function pickShip(string $code, string $id, string $path, string $pick): void {
    $r = withLocks([shipLock($code), cadetLock($code, $id)], static function () use ($code, $id, $path, $pick) {
        $taken = takenShips($code, $id); if (in_array(strtolower($pick), $taken, true)) return ['taken' => true, 'offers' => shipNameOffer($taken)];
        $s = needStudent(); $s['ship'] = ['name' => $pick, 'wants' => '', 'status' => 'ok', 'from' => 'list', 'at' => date('c')];
        if (is_array($s['state'] ?? null)) $s['state']['ship'] = $pick; writeJson($path, $s); return ['ship' => $s['ship']]; });
    if (!empty($r['taken'])) fail('A classmate flies a ship with that name. Pick another one.', 409, ['offers' => $r['offers']]);
    out(['ok' => true, 'status' => 'ok', 'ship' => $r['ship']]);
}

/* ---------------------------------------------------------------- cards in a saved game
   A card in the game is { r: kind, n: name } today; a catalogue card adds id. For cards that can move between classmates,
   the page also gives each card its own mark u (letters and digits). The kinds: common, rare, and epic (saved as "gold"). */
function cardKey(array $c): string { $k = known($c); return $k ? $k['id'] : (string)($c['id'] ?? ($c['n'] ?? '')); }
function cardKind(array $c): string {
    $k = known($c); if ($k) return $k['group'] === 'ship part' ? 'part' : ($k['group'] === 'upgrade' ? 'upgrade' : $k['rarity']);
    $r = (string)($c['r'] ?? ''); return $r === 'gold' ? 'epic' : $r;
}
/* A card as other children may see it: only its id, name, kind and mark, in plain letters. The page wrote it, so it is cleaned first. */
function cleanCard(array $c): array {
    $o = []; if (isset($c['id']) && is_scalar($c['id'])) $o['id'] = substr(preg_replace('/[^A-Za-z0-9_\-]/', '', (string)$c['id']) ?? '', 0, 40);
    if (isset($c['n']) && is_scalar($c['n'])) $o['n'] = substr(trim(preg_replace('/[^A-Za-z0-9 \'\-]/', '', (string)$c['n']) ?? ''), 0, 40);
    $r = (string)($c['r'] ?? ''); $o['r'] = in_array($r, ['common', 'rare', 'gold', 'epic'], true) ? $r : 'common';
    if (uidOk($c['u'] ?? null)) $o['u'] = (string)$c['u'];
    foreach (['id', 'n'] as $k) if (isset($o[$k]) && $o[$k] === '') unset($o[$k]);
    return $o;
}
function cardsOf(?array $state): array { $out = []; if (!is_array($state) || !is_array($state['cards'] ?? null)) return $out;
    foreach ($state['cards'] as $c) if (is_array($c)) { $c = cleanCard($c); $k = known($c);
        if ($k) { $c['id'] = $k['id']; $c['n'] = $k['name']; if ($k['rarity'] !== '') $c['r'] = $k['rarity'] === 'epic' ? 'gold' : $k['rarity']; }   // the list decides, not the page
        if (cardKey($c) !== '') $out[] = $c; }
    return $out; }
function uidOk($u): bool { return is_string($u) && preg_match('/^[A-Za-z0-9]{6,20}$/', $u) === 1; }
/* Cards that moved in a battle are written in the cadet's ledger. Every save passes through it, so an iPad that still shows an
   old card book cannot bring back a card that left, or lose one that came. Applying it twice changes nothing. */
function applyLedger(array &$s, ?array $state): array {
    if (!is_array($state)) return [$state, false];
    $gone = array_flip($s['ledger']['gone'] ?? []); $came = $s['ledger']['came'] ?? []; $seen = []; $kept = []; $changed = false;
    foreach (is_array($state['cards'] ?? null) ? $state['cards'] : [] as $c) {
        if (!is_array($c)) { $changed = true; continue; }
        $u = $c['u'] ?? null;
        if (uidOk($u)) { if (isset($gone[$u]) || isset($seen[$u])) { $changed = true; continue; } $seen[$u] = true; }      // a card that left, or the same card twice
        $kept[] = $c;
    }
    foreach ($came as $c) { $u = (string)($c['u'] ?? ''); if (isset($gone[$u]) || isset($seen[$u])) continue; $kept[] = $c; $seen[$u] = true; $changed = true; }
    // both lists are kept for good (a few bytes for each battle), so even a very old card book is put right
    if ($changed) $state['cards'] = $kept;
    return [$state, $changed];
}

/* What the teacher's class view shows for one cadet. Worked out from the saved game, so the page cannot simply claim it. */
function summary(?array $state): ?array {
    if (!is_array($state)) return null;
    $done = is_array($state['done'] ?? null) ? count(array_filter($state['done'])) : 0;
    $v = is_array($state['v'] ?? null) ? $state['v'] : null; $hist = $v && is_array($v['hist'] ?? null) ? $v['hist'] : []; $last = $hist ? end($hist) : null;
    $ending = null;
    if (is_array($last)) { $p = ($last['mood'] ?? 0) >= 600; $e = ($last['actual'] ?? 0) >= 1650; $ending = $p && $e ? 'Voltara shines' : ($p ? 'Happy, but short of power' : ($e ? 'Power, but not happy' : 'Worse off')); }
    $t = is_array($state['trade'] ?? null) ? $state['trade'] : null; $kinds = ['common' => 0, 'rare' => 0, 'epic' => 0, 'part' => 0, 'upgrade' => 0];
    foreach (cardsOf($state) as $c) { $k = cardKind($c); if (isset($kinds[$k])) $kinds[$k]++; }
    /* the asteroid belt (version 107): S.belt.lvl, 1 to 14 (the game's BELT_LV), and S.belt.pass, how many belts passed at each level */
    $belt = is_array($state['belt'] ?? null) ? $state['belt'] : null; $beltLvl = $belt ? max(1, min(14, (int)($belt['lvl'] ?? 1))) : 0; $belts = 0;
    if ($belt && is_array($belt['pass'] ?? null)) foreach ($belt['pass'] as $v) $belts += is_numeric($v) ? max(0, (int)$v) : 0;
    /* [0.4] the battle count by Marc's decision 5 (gmq-world-count.php). Here without live battles; t_class and the cadet's answers add them. */
    $bc = battleCount($state, 0); $batUsed = $bc['used_game'];
    return ['where' => (string)($state['mode'] ?? ''), 'room' => (string)($state['room'] ?? ''), 'tasks' => min(15, $done), 'parts' => is_array($state['parts'] ?? null) ? min(5, count($state['parts'])) : 0,
        'cards' => count(cardsOf($state)), 'card_kinds' => $kinds, 'secrets' => is_array($state['secrets'] ?? null) ? count($state['secrets']) : 0,
        'voltara_day' => $v ? (int)($v['day'] ?? 0) : 0, 'voltara' => $ending, 'gems' => $t ? (int)($t['gems'] ?? 0) : 0, 'trade_best' => $t ? (int)($t['best'] ?? 0) : 0,
        'hazards' => is_array($state['flu'] ?? null) ? max(0, min(4, (int)($state['flu']['lvl'] ?? 1) - 1)) : 0,
        'belt' => $beltLvl, 'belts' => $belts, 'battles_used' => $batUsed, 'battles_left' => $bc['left'], 'battles_earned' => $bc['earned'], 'jobs' => $bc['jobs'], 'finds' => $bc['finds'], 'quests' => $bc['quests']];
}
/* A rough size of a game, only to notice when a save makes a game go back (a new game by mistake, or an old iPad). */
/* [0.4.2, the log-in fixes, 3 December; Marc's choice A] a cadet's server game is still "nearly empty": no tasks done, no cards, and the teacher has
   never cleared it. Then the game on the iPad they log in from may come in (the page asks only when the iPad's game has tasks or cards).
   A game the teacher cleared stays cleared. */
function bringable(array $s): bool { if (!empty($s['reset_at'])) return false; $m = summary($s['state'] ?? null); return !$m || ((int)$m['tasks'] === 0 && (int)$m['cards'] === 0); }
function progress(?array $state): int { $m = summary($state); if (!$m) return 0; return $m['tasks'] * 5 + $m['parts'] * 5 + $m['cards'] + $m['secrets'] + $m['voltara_day'] + (int)floor($m['trade_best'] / 1000) + $m['belts'] + $m['battles_used']; }
function backup(array &$s, ?array $state, string $why): void {
    if (!is_array($state) || progress($state) === 0) return;
    $b = is_array($s['backups'] ?? null) ? $s['backups'] : [];
    if ($b && ($b[0]['why'] ?? '') === $why && strtotime((string)$b[0]['at']) > time() - 600) {      // one copy per reason in ten minutes is enough: the bigger one
        if (progress($state) < progress(is_array($b[0]['state'] ?? null) ? $b[0]['state'] : null)) return; array_shift($b); }
    array_unshift($b, ['at' => date('c'), 'why' => $why, 'summary' => summary($state), 'state' => $state]); $s['backups'] = array_slice($b, 0, MAX_BACKUPS);
}

/* ---------------------------------------------------------------- the cadet */
function needStudent(): array {
    if (empty($_SESSION['class']) || empty($_SESSION['id'])) fail('Please log in.', 401);
    $s = readJson(studentPath($_SESSION['class'], $_SESSION['id']));
    if (!$s) fail('Please log in.', 401);
    // A reused alias must never give an earlier login access to the new account.
    if (isset($_SESSION['owner'])) {
        if (!hash_equals($_SESSION['owner'], (string)($s['save_owner'] ?? ''))) fail('Please log in.', 401);
    } elseif (!newest($s)) fail('Please log in.', 401);
    return $s;
}
function newest(array $s): bool { return empty($s['login']) || hash_equals((string)$s['login'], (string)($_SESSION['lg'] ?? '')); }
// Queued announcements may predate a change to the class display setting.
// Keep the outcome but drop any previous name. Never send both versions.
function cadetNews(array $s, array $class): array {
    $items = [];
    foreach ($s['news'] ?? [] as $item) {
        $same = ($item['show'] ?? 'cadet') === ($class['show'] ?? 'cadet');
        $items[] = ['at' => $item['at'], 'say' => $same ? $item['say'] :
            ($item['anonymous'] ?? 'A classmate played against your deck. Check your cards.')];
    }
    return $items;
}
/* what every cadet answer carries: the game, its count of saves, and news from battles while the cadet was away */
function cadetOut(array $s, array $class, array $more = []): array {
    // A private lookup key for queued work, never a credential or a classmate identifier.
    // Upgrade a still-signed-in older device once. Keep its revision and save intact.
    if (empty($s['save_owner'])) {
        $code = $_SESSION['class']; $id = $_SESSION['id'];
        $s = withLocks([cadetLock($code, $id)], static function () use ($code, $id) {
            $row = needStudent();
            if (empty($row['save_owner'])) {
                $row['save_owner'] = token(32);
                writeJson(studentPath($code, $id), $row);
            }
            return $row;
        });
    }
    $_SESSION['owner'] = $s['save_owner'];
    return ['ok' => true, 'save_owner' => $s['save_owner'], 'tally_names' => ($class['show'] ?? 'cadet') !== 'ship', 'name' => $s['name'], 'class' => $class['name'] ?? '', 'state' => $s['state'], 'rev' => (int)($s['rev'] ?? 0), 'saved_at' => $s['saved_at'], 'ship' => $s['ship'], 'ai' => aiOn(),
        'names' => $class['names'] ?? 'approve', 'share' => shareOf($class), 'news' => cadetNews($s, $class), 'version' => VERSION,
        'first' => (int)($s['rev'] ?? 0) === 0 && $s['state'] === null && empty($s['reset_at']), 'bring' => bringable($s),      // [0.4.2]
        'live_used' => (int)($s['live_used'] ?? 0), 'battles' => battleCount($s['state'], (int)($s['live_used'] ?? 0))] + $more;      // [0.4] the game shows the same count      // the page may send this iPad's own game as the first save
}
function allowOf(array $class): string { return implode(', ', is_array($class['allow'] ?? null) ? $class['allow'] : []); }
function shareOf(array $class): array { return ['board' => !empty($class['board']), 'battles' => (string)($class['battles'] ?? 'off'), 'show' => (string)($class['show'] ?? 'cadet'), 'live' => (string)($class['live'] ?? 'on'), 'near' => (string)($class['near'] ?? 'off'), 'test_tools' => !empty($class['test_tools'])]; }

if ($action === 'health') {                                     // anyone may ask: it says what works, never a path, a key or a name
    $probe = ''; $word = '';
    $writable = is_dir($DATA) && is_writable($DATA); $root = realpath((string)($_SERVER['DOCUMENT_ROOT'] ?? '')) ?: ''; $real = realpath($DATA) ?: '';
    $inside = $root !== '' && $real !== '' && strpos($real . '/', rtrim($root, '/') . '/') === 0; $api = realpath(__DIR__) ?: '';
    $inApi = $api !== '' && $real !== '' && strpos($real . '/', $api . '/') === 0;                     // under the API's own folder: always reachable the way the API is (an Alias too)
    if (($inside || $inApi) && $writable) { $word = token(6); @file_put_contents("$DATA/probe.txt", $word);
        $probe = $inApi ? rtrim(str_replace('\\', '/', dirname((string)($_SERVER['SCRIPT_NAME'] ?? ''))), '/') . substr($real, strlen($api)) . '/probe.txt' : substr($real, strlen(rtrim($root, '/'))) . '/probe.txt'; }
    $inside = $inside || $inApi;
    $t = readJson("$DATA/teacher.json"); $file = (string)($CONFIG['constraint_file'] ?? (__DIR__ . '/constraints/gmq-world.txt'));
    out(['ok' => true, 'version' => VERSION, 'php' => PHP_MAJOR_VERSION . '.' . PHP_MINOR_VERSION, 'php_ok' => version_compare(PHP_VERSION, '7.4.0', '>='), 'config' => file_exists(__DIR__ . '/config.php'),
        'data_writable' => $writable, 'data_inside_web' => $inside, 'probe_url' => $probe, 'probe_word' => $probe ? $word : '', 'sessions_ok' => is_dir($SESS) && is_writable($SESS), 'session_hours' => $HOURS,
        'teacher_set' => (bool)($t && !empty($t['password_hash'])), 'setup_ready' => !empty($CONFIG['setup_code']), 'constraint_file' => is_file($file), 'card_list' => catalogue()['n'], 'cross_site' => (string)($CONFIG['allow_origin'] ?? ''), 'ai' => aiOn() ? (string)$CONFIG['ai']['provider'] : 'off', 'https' => $https]);
}
if ($action === 'join') {
    $code = slug((string)($in['class'] ?? ''), 12); $name = cleanName((string)($in['name'] ?? ''), 16); $pin = (string)($in['pin'] ?? '');
    $class = $code === '' ? null : readJson(classPath($code)); if (!$class) fail('That class code is not known. Ask your teacher.', 404);
    if (strlen($name) < 2) fail('Type your name: letters only, at least 2.');
    if (rudeName($name) && !in_array(strtolower($name), array_map('strtolower', is_array($class['allow'] ?? null) ? $class['allow'] : []), true)) fail('Please use your own name. If this is your real name, ask your teacher to allow it on the Commander\'s Desk.');
    if (!preg_match('/^[0-9]{4}$/', $pin)) fail('Your secret number has 4 digits.');
    $id = slug($name); $path = studentPath($code, $id); $lg = token();
    $s = withLocks([cadetLock($code, $id)], static function () use ($path, $class, $code, $id, $name, $pin, $lg) {
        $s = readJson($path); if (!$s && is_file($path)) fail('This name cannot be opened just now. Ask your teacher.', 500);      // never treat a file that cannot be read as a new cadet
        if (!$s) {
            if (!empty($class['closed'])) fail('This class is not taking new cadets. Ask your teacher.', 403);
            if (count(glob(dirname($path) . '/*.json') ?: []) >= 60) fail('This class is full.', 403);
            $s = ['id' => $id, 'name' => $name, 'pin_hash' => password_hash($pin, PASSWORD_DEFAULT), 'tries' => 0, 'locked_until' => 0, 'created' => date('c'), 'state' => null, 'saved_at' => null, 'rev' => 0,
                'ship' => ['name' => '', 'wants' => '', 'status' => 'none'], 'codes_ok' => [], 'news' => [], 'ledger' => ['gone' => [], 'came' => []], 'deck' => ['open' => false, 'uids' => null]];
            logLine("new cadet $code/$id");
        } else {
            if (($s['locked_until'] ?? 0) > time()) fail('Too many wrong tries. Wait ten minutes, or ask your teacher.', 429);
            if (!password_verify($pin, (string)$s['pin_hash'])) { $s['tries'] = ($s['tries'] ?? 0) + 1; if ($s['tries'] >= MAX_TRIES) { $s['locked_until'] = time() + LOCK_SECONDS; $s['tries'] = 0; logLine("locked $code/$id"); } writeJson($path, $s); fail("That is not the secret number for this name. If this is not your game, add a letter to your name, like $name B.", 403); }
            $s['tries'] = 0;
        }
        if (empty($s['save_owner'])) $s['save_owner'] = token(32);
        $s['login'] = $lg; $s['login_at'] = date('c');               // this device is now the one that saves; an older one is told the game moved
        writeJson($path, $s); return $s;
    });
    session_regenerate_id(true); $_SESSION = ['class' => $code, 'id' => $id, 'lg' => $lg, 'joined' => microtime(true)];
    out(cadetOut($s, $class, ['session' => session_id()]));
}
if ($action === 'logout') { $_SESSION = []; session_destroy(); out(['ok' => true]); }

/* everything below needs a cadet who is logged in, or the teacher */
if (in_array($action, ['load', 'save', 'claim', 'code', 'name', 'ask', 'board', 'deck', 'rivals', 'battle_start', 'battle_accept', 'battle_cancel', 'battle_end', 'news_seen', 'test_starter', 'ship_offer', 'ship_pick', 'room', 'invite', 'invite_cancel', 'invite_answer', 'live', 'live_move', 'live_leave', 'live_end', 'near', 'tally_scores'], true)) {
    $code = (string)($_SESSION['class'] ?? ''); $id = (string)($_SESSION['id'] ?? ''); needStudent();
    $class = readJson(classPath($code)) ?? ['name' => '']; $path = studentPath($code, $id);

    if ($action === 'tally_scores') {
        require_once __DIR__ . '/gmq-world-live.php';
        require_once __DIR__ . '/gmq-world-tally.php';
        out(tallyClassScores($code, $id, $class));
    }
    if ($action === 'load') { $s = needStudent(); out(cadetOut($s, $class, ['newest' => newest($s)])); }

    if ($action === 'claim') {                                     // "Bring my game to this iPad": this log in becomes the one that saves, and takes the newest game
        $s = withLocks([cadetLock($code, $id)], static function () use ($path) { $s = needStudent(); $s['login'] = (string)($_SESSION['lg'] ?? token()); $_SESSION['lg'] = $s['login']; writeJson($path, $s); return $s; });
        out(cadetOut($s, $class, ['newest' => true]));
    }

    if ($action === 'save') {
        $state = $in['state'] ?? null; if (!is_array($state)) fail('Nothing to save.');
        $enc = jencode($state); if ($enc === false || json_decode($enc, false, 500) === null) fail('That game cannot be saved.');     // it must be readable again, with room to spare
        if (strlen($enc) > MAX_STATE_BYTES) fail('That game is too big to save.', 413);
        $hasRev = array_key_exists('rev', $in) && is_int($in['rev']); $caps = is_array($in['caps'] ?? null) ? array_values(array_intersect($in['caps'], ['rev', 'cards'])) : null;
        $res = withLocks([cadetLock($code, $id)], static function () use ($path, $state, $hasRev, $in, $caps, $code, $id, $class) {
            $s = needStudent();
            /* 1. an older iPad: the cadet has logged in somewhere newer since. Its game is not written over the newer one. */
            if (!newest($s)) { if (progress($state) > progress($s['state'])) { backup($s, $state, 'from another iPad, not kept'); writeJson($path, $s); }
                return [409, ['ok' => false, 'moved' => true, 'error' => 'Your game is open on another iPad. Log out and in again to bring it here.']]; }
            /* 2. the server's game changed since this page last had it (the teacher cleared or brought back a game) */
            $keep = static function () use (&$s, $state, $path) { if (progress($state) > progress($s['state'])) { backup($s, $state, 'from an iPad that was open, not kept'); writeJson($path, $s); } };
            if ($hasRev && (int)$in['rev'] !== (int)($s['rev'] ?? 0)) { $keep(); return [409, ['ok' => false, 'newer' => true, 'error' => 'There is a newer game on the server.', 'state' => $s['state'], 'rev' => (int)($s['rev'] ?? 0)]]; }
            if (!$hasRev && !empty($s['reset_at']) && (float)($_SESSION['joined'] ?? 0) < (float)$s['reset_at']) { $keep(); return [409, ['ok' => false, 'newer' => true, 'error' => 'Your Commander changed your game. Log out and in again.']]; }
            /* 3. A cadet's very first save may bring the game this iPad already holds: the class link's game, with the cards earned on the
               station [Marc, 28 November: children keep the cards they earn on the station]. The game is known by its own number (packSeed,
               made once when it began). One game belongs to one cadet in a class, so a child cannot bring in a classmate's game. */
            $first = (int)($s['rev'] ?? 0) === 0 && $s['state'] === null && empty($s['reset_at']);
            $gid = ($first || bringable($s)) && is_int($state['packSeed'] ?? null) ? 'g' . $state['packSeed'] : '';      // [0.4.2] also while the server's game is nearly empty: a game brought in then is checked the same way
            if ($gid !== '') {
                $owner = withLocks([claimLock($code)], static function () use ($code, $id, $gid) { $c = readJson(claimPath($code)) ?? []; if (!empty($c[$gid]) && $c[$gid] !== $id) return (string)$c[$gid]; $c[$gid] = $id; writeJson(claimPath($code), $c); return $id; });
                if ($owner !== $id) { logLine("claim refused $code/$id"); return [409, ['ok' => false, 'claimed' => true, 'error' => "This iPad's game already belongs to another cadet in your class. Ask your teacher."]]; }
            }
            if ($first && progress($state) > 0) $s['first_from'] = ['at' => date('c'), 'summary' => summary($state)];
            /* 4. keep it */
            $state['ship'] = (string)($s['ship']['name'] ?? '');                         // the ship's name is the server's to give: only an approved name is kept
            if (isset($state['botName']) && rude((string)$state['botName'], true)) $state['botName'] = '';
            [$state, $changed] = applyLedger($s, $state);
            if (progress($state) < progress($s['state'])) backup($s, $s['state'], 'before the game went back');
            $s['state'] = $state; $s['saved_at'] = date('c'); $s['summary'] = summary($state); $s['rev'] = (int)($s['rev'] ?? 0) + 1; $s['caps'] = $caps ?? [];      // what this page can do; an old page says nothing
            writeJson($path, $s);
            return [200, ['ok' => true, 'saved_at' => $s['saved_at'], 'rev' => $s['rev'], 'ship' => $s['ship'], 'news' => cadetNews($s, $class),
                'live_used' => (int)($s['live_used'] ?? 0), 'battles' => battleCount($state, (int)($s['live_used'] ?? 0))] + ($changed ? ['cards' => $state['cards']] : [])];      // [0.4] the count, with live battles
        });
        if (!empty($res[1]['ok'])) $res[1]['near'] = (string)($class['near'] ?? 'off');      // [0.4.4] the Desk's "Seeing each other" switch: the game asks where classmates are only while it is on
        out($res[1], $res[0]);
    }
    if ($action === 'code') {                                     // a real-life task: the teacher's code is checked here, and is never sent to the page
        $task = (string)($in['task'] ?? ''); $codes = ($class['codes'] ?? []) + DEFAULT_CODES; if (!isset($codes[$task])) fail('That task has no code.');
        $right = withLocks([cadetLock($code, $id)], static function () use ($path, $task, $codes, $in) {
            $s = needStudent(); if (($s['code_lock'] ?? 0) > time()) fail('Too many wrong codes. Go and see your Commander.', 429);
            $a = trim((string)($in['code'] ?? '')); $b = (string)$codes[$task];
            $right = preg_match('/^[0-9]+$/', $a) && preg_match('/^[0-9]+$/', $b) ? ltrim($a, '0') === ltrim($b, '0') : $a === $b;      // "0420" and "420" are the same number
            if ($right) { $s['codes_ok'][$task] = date('c'); $s['code_tries'] = 0; } else { $s['code_tries'] = ($s['code_tries'] ?? 0) + 1; if ($s['code_tries'] >= 8) { $s['code_lock'] = time() + 300; $s['code_tries'] = 0; } }
            writeJson($path, $s); return $right;
        });
        out(['ok' => true, 'right' => $right]);
    }
    /* [0.4] Ship names come from the list [Source: Marc, 29 November]. The game shows three (ship_offer) and the child taps one (ship_pick).
       A typed name ("name ship Swift Comet", the game before the picker) counts only when it is on the list; otherwise three names are offered. */
    if ($action === 'ship_offer') { $me = needStudent(); out(['ok' => true, 'names' => shipNameOffer(takenShips($code, $id)), 'ship' => (string)($me['ship']['name'] ?? '')]); }
    if ($action === 'ship_pick') { $pick = shipNameFind((string)($in['name'] ?? '')); if ($pick === null) fail('That name is not on the list.', 400, ['offers' => shipNameOffer(takenShips($code, $id))]); pickShip($code, $id, $path, $pick); }
    if ($action === 'name') {
        $pick = shipNameFind((string)($in['ship'] ?? ''));
        if ($pick === null) { $o = shipNameOffer(takenShips($code, $id)); out(['ok' => true, 'status' => 'refused', 'offers' => $o, 'say' => 'Ship names come from the list. Pick one: ' . implode(', ', $o) . '.']); }
        pickShip($code, $id, $path, $pick);
    }
    if ($action === 'news_seen') { withLocks([cadetLock($code, $id)], static function () use ($path) { $s = needStudent(); $s['news'] = []; writeJson($path, $s); }); out(['ok' => true]); }
    if ($action === 'ask') askAI($class);
    if (in_array($action, ['room', 'invite', 'invite_cancel', 'invite_answer', 'live', 'live_move', 'live_leave', 'live_end'], true)) { require_once __DIR__ . '/gmq-world-cards.php'; require __DIR__ . '/gmq-world-live.php'; liveAction($action, $in, $code, $id, $class); }      // [0.4] live battles
    if ($action === 'near') { require_once __DIR__ . '/gmq-world-cards.php'; require_once __DIR__ . '/gmq-world-live.php'; require __DIR__ . '/gmq-world-near.php'; nearAction($in, $code, $id, $class); }      // [0.4.4] seeing each other
    require_once __DIR__ . '/gmq-world-cards.php';                // the class card board and battles
    cardsAction($action, $in, $code, $id, $class);
}

/* ---------------------------------------------------------------- the AI: how the world answers what nobody planned for */
function aiOn(): bool { global $CONFIG; return !empty($CONFIG['ai']['provider']) && ($CONFIG['ai']['provider'] === 'mock' || !empty($CONFIG['ai']['key'])); }
/* The reply is checked before a child sees it. The AI may describe. It may not give numbers the world did not give it, mark, reward, or run long. */
function checkReply(string $reply, string $slice): array {
    $r = trim(preg_replace('/\s+/', ' ', strip_tags($reply)) ?? ''); $r = trim(preg_replace('/\[[A-Z]+:[^\]]*\]/', '', $r) ?? '');          // tags are for the server, not the child
    if ($r === '') return [false, 'empty'];
    if (strlen($r) > 420) return [false, 'too long'];
    $sentences = preg_split('/(?<=[.!?])\s+/', $r) ?: []; if (count($sentences) > 4) return [false, 'too many sentences'];
    foreach ($sentences as $sn) if (str_word_count($sn) > 16) return [false, 'a sentence is too long'];
    if (preg_match_all('/\d[\d,]*/', $r, $m)) foreach ($m[0] as $n) { $n = str_replace(',', '', $n); if (!preg_match('/(?<![\d,])' . preg_quote($n, '/') . '(?![\d])/', str_replace(',', '', $slice))) return [false, "a number the world did not give: $n"]; }
    if (preg_match('/\b(the answer is|correct|well done|you (earn|win|get) a card|gold card|as an ai|language model)\b/i', $r)) return [false, 'marks, rewards or steps out of the world'];
    if (rude($r)) return [false, 'unkind words'];
    if (preg_match('/[^\x20-\x7E\x{2018}\x{2019}\x{201C}\x{201D}\x{2026}\x{2014}]/u', $r)) return [false, 'odd characters'];
    return [true, $r];
}
function askModel(string $system, string $user): ?string {
    global $CONFIG; $ai = $CONFIG['ai'] ?? [];
    if (($ai['provider'] ?? '') === 'mock') { $f = $ai['mock_file'] ?? ''; return is_string($f) && is_file($f) ? trim((string)file_get_contents($f)) : 'You look around. Nothing answers.'; }
    $ch = curl_init(rtrim((string)($ai['url'] ?? 'https://api.deepseek.com/v1'), '/') . '/chat/completions');        // the same kind of address the Math Skills engine calls
    curl_setopt_array($ch, [CURLOPT_POST => true, CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 20, CURLOPT_HTTPHEADER => ['Content-Type: application/json', 'Authorization: Bearer ' . $ai['key']],
        CURLOPT_POSTFIELDS => json_encode(['model' => (string)($ai['model'] ?? 'deepseek-v4-flash'), 'temperature' => 0.7, 'max_tokens' => 160, 'messages' => [['role' => 'system', 'content' => $system], ['role' => 'user', 'content' => $user]]])]);
    $res = curl_exec($ch); $code = curl_getinfo($ch, CURLINFO_HTTP_CODE); curl_close($ch);
    if ($res === false || $code !== 200) { logLine("ai http $code"); return null; }
    $d = json_decode((string)$res, true); return is_array($d) ? (string)($d['choices'][0]['message']['content'] ?? '') : null;
}
function askAI(array $class): void {
    global $CONFIG, $in; if (!aiOn()) out(['ok' => true, 'say' => null, 'why' => 'The AI is switched off.']);
    $text = substr(trim((string)($in['text'] ?? '')), 0, 80); $slice = substr(trim((string)($in['slice'] ?? '')), 0, 3000);
    if ($text === '' || $slice === '') fail('Nothing to ask.'); if (rude($text)) out(['ok' => true, 'say' => null, 'why' => 'unkind words']);
    $now = time(); $_SESSION['asks'] = array_values(array_filter($_SESSION['asks'] ?? [], static function ($t) use ($now) { return $t > $now - 60; })); if (count($_SESSION['asks']) >= 12) out(['ok' => true, 'say' => null, 'why' => 'too many questions in one minute']); $_SESSION['asks'][] = $now;
    $who = $_SESSION['class'] . '/' . $_SESSION['id']; session_write_close();                       // the AI can take seconds: this device's saves must not wait for it
    $file = (string)($CONFIG['constraint_file'] ?? (__DIR__ . '/constraints/gmq-world.txt')); $system = is_file($file) ? (string)file_get_contents($file) : ''; if ($system === '') out(['ok' => true, 'say' => null, 'why' => 'The constraint file is missing.']);
    $reply = askModel($system, "MODE: EXPLORE\nWORLD SLICE:\n$slice\n\nTHE CADET TYPES: $text"); if ($reply === null) out(['ok' => true, 'say' => null, 'why' => 'The AI did not answer.']);
    [$good, $r] = checkReply($reply, $slice . ' ' . $text); logLine('ask ' . $who . ' ' . ($good ? 'ok' : "refused: $r"));
    out(['ok' => true, 'say' => $good ? $r : null, 'why' => $good ? null : $r]);
}

/* ---------------------------------------------------------------- the teacher */
function setupTries(string $file, string $word, string $typed): void {     // five wrong setup words lock the door for ten minutes
    $t = readJson($file) ?? []; if (($t['locked_until'] ?? 0) > time()) fail('Too many wrong tries. Wait ten minutes.', 429);
    if (!hash_equals($word, $typed)) { $t['tries'] = ($t['tries'] ?? 0) + 1; if ($t['tries'] >= MAX_TRIES) { $t['locked_until'] = time() + LOCK_SECONDS; $t['tries'] = 0; } writeJson($file, $t); fail('That is not the setup word in config.php.', 403); }
}
if ($action === 't_setup') { withLocks(['teacher'], static function () use ($in) { global $DATA, $CONFIG;                                     // the first time only: the setup word from config.php lets the teacher choose a password, with no command line
    $t = readJson("$DATA/teacher.json"); if ($t && !empty($t['password_hash'])) fail('The teacher password is already set.', 409);
    $word = (string)($CONFIG['setup_code'] ?? ''); if (strlen($word) < 6) fail('First write a setup word (6 letters or more) in api/config.php, on the server.', 503);
    setupTries("$DATA/setup.json", $word, (string)($in['setup_code'] ?? ''));
    $pw = (string)($in['password'] ?? ''); if (strlen($pw) < 8) fail('Choose a teacher password of at least 8 characters.');
    writeJson("$DATA/teacher.json", ['password_hash' => password_hash($pw, PASSWORD_DEFAULT), 'tries' => 0, 'locked_until' => 0, 'set' => date('c')]); @unlink("$DATA/setup.json"); logLine('teacher password set from the Desk');
    }); session_regenerate_id(true); $_SESSION = ['teacher' => true]; out(['ok' => true, 'ai' => aiOn()]);
}
if ($action === 't_login') { withLocks(['teacher'], static function () use ($in) { global $DATA;      // five wrong tries lock the door, even when many arrive at once
    $t = readJson("$DATA/teacher.json"); if (!$t || empty($t['password_hash'])) fail('No teacher password is set on the server yet.', 503, ['setup' => true]);
    if (($t['locked_until'] ?? 0) > time()) fail('Too many wrong tries. Wait ten minutes.', 429);
    if (!password_verify((string)($in['password'] ?? ''), (string)$t['password_hash'])) { $t['tries'] = ($t['tries'] ?? 0) + 1; if ($t['tries'] >= MAX_TRIES) { $t['locked_until'] = time() + LOCK_SECONDS; $t['tries'] = 0; } writeJson("$DATA/teacher.json", $t); fail('That is not the teacher password.', 403); }
    $t['tries'] = 0; writeJson("$DATA/teacher.json", $t); }); session_regenerate_id(true); $_SESSION = ['teacher' => true]; out(['ok' => true, 'ai' => aiOn(), 'session' => session_id()]);
}
if (strpos($action, 't_') === 0) {
    if (empty($_SESSION['teacher'])) fail('Teacher log in needed.', 401);
    $code = slug((string)($in['class'] ?? ''), 12);
    if ($action === 't_classes') { $list = []; foreach (glob("$DATA/classes/*.json") ?: [] as $f) { $c = readJson($f); if ($c) $list[] = ['code' => $c['code'], 'name' => $c['name'], 'cadets' => count(glob("$DATA/students/{$c['code']}/*.json") ?: [])]; } out(['ok' => true, 'classes' => $list]); }
    if ($action === 't_new_class') {
        $name = substr(trim(preg_replace('/[^A-Za-z0-9 \-]/', '', (string)($in['name'] ?? '')) ?? ''), 0, 30); if ($name === '') fail('Give the class a name.');
        do { $new = ''; for ($i = 0; $i < 5; $i++) $new .= 'abcdefghjkmnpqrstuvwxyz23456789'[random_int(0, 30)]; } while (is_file(classPath($new)));   // no letters that look like numbers
        writeJson(classPath($new), ['code' => $new, 'name' => $name, 'created' => date('c'), 'codes' => DEFAULT_CODES, 'names' => 'approve', 'closed' => false, 'board' => false, 'battles' => 'off', 'show' => 'ship', 'live' => 'off', 'near' => 'off']); logLine("new class $new"); out(['ok' => true, 'code' => $new, 'name' => $name]);
    }
    $class = readJson(classPath($code)); if (!$class) fail('No such class.', 404);
    if ($action === 't_class') {
        $rows = []; foreach (cadetsOf($code) as $s) $rows[] = ['id' => $s['id'], 'name' => $s['name'], 'saved_at' => $s['saved_at'], 'ship' => $s['ship'], 'codes_ok' => array_keys($s['codes_ok'] ?? []), 'locked' => ($s['locked_until'] ?? 0) > time(),
            'summary' => $s['summary'] ?? null, 'backups' => count($s['backups'] ?? []), 'deck_open' => !empty($s['deck']['open']), 'first_from' => $s['first_from'] ?? null,
            'battles' => battleCount($s['state'], (int)($s['live_used'] ?? 0))];          // [0.4] worked out now: live battles change it between saves
        usort($rows, static function ($a, $b) { return strcmp($a['name'], $b['name']); });
        out(['ok' => true, 'class' => ['code' => $class['code'], 'name' => $class['name'], 'codes' => ($class['codes'] ?? []) + DEFAULT_CODES, 'names' => $class['names'] ?? 'approve', 'closed' => !empty($class['closed']), 'allow' => allowOf($class)] + shareOf($class), 'cadets' => $rows]);
    }
    if ($action === 't_set') {
        withLocks([classLock($code)], static function () use ($code, $in) {
            $class = readJson(classPath($code)) ?? [];
            $was = shareOf($class);
            if (isset($in['codes']) && is_array($in['codes'])) foreach (DEFAULT_CODES as $k => $_) if (isset($in['codes'][$k]) && preg_match('/^[0-9]{3,4}$/', (string)$in['codes'][$k])) $class['codes'][$k] = (string)$in['codes'][$k];
            if (isset($in['names']) && in_array($in['names'], ['approve', 'auto'], true)) $class['names'] = $in['names'];
            if (isset($in['closed'])) $class['closed'] = (bool)$in['closed'];
            if (isset($in['board'])) $class['board'] = (bool)$in['board'];
            if (isset($in['battles']) && in_array($in['battles'], ['off', 'friendly', 'swap', 'away-safe'], true)) $class['battles'] = $in['battles'];
            if (isset($in['show']) && in_array($in['show'], ['cadet', 'ship', 'first'], true)) $class['show'] = $in['show'];
            if (isset($in['live']) && in_array($in['live'], ['on', 'off'], true)) $class['live'] = $in['live'];          // [0.4] live battles in the battle room
            if (isset($in['near']) && in_array($in['near'], ['on', 'off'], true)) $class['near'] = $in['near'];          // [0.4.4] seeing each other (off until the teacher turns it on)
            if (isset($in['test_tools'])) $class['test_tools'] = (bool)$in['test_tools'];
            if (isset($in['allow']) && is_string($in['allow'])) $class['allow'] = array_slice(array_values(array_unique(array_filter(array_map(static function ($n) { return cleanName($n, 16); }, explode(',', $in['allow']))))), 0, 60);   // real names the check refuses
            writeJson(classPath($code), $class);
            $now = shareOf($class);
            if ($was['live'] !== $now['live'] || $was['near'] !== $now['near']) {
                require_once __DIR__ . '/gmq-world-live.php';
                require_once __DIR__ . '/gmq-world-near.php';
                clearPresence($code, $was['live'] !== $now['live'], $was['near'] !== $now['near']);
            }
        });
        out(['ok' => true]);
    }
    if ($action === 't_board' || $action === 't_battles' || $action === 't_battle_record') { require __DIR__ . '/gmq-world-cards.php'; teacherCards($action, $code, $class); }
    if ($action === 't_live') { require_once __DIR__ . '/gmq-world-cards.php'; require __DIR__ . '/gmq-world-live.php'; teacherLive($code); }      // [0.4] the class's live battles
    if ($action === 't_near') { require_once __DIR__ . '/gmq-world-cards.php'; require_once __DIR__ . '/gmq-world-live.php'; require __DIR__ . '/gmq-world-near.php'; teacherNear($code, $class); }      // [0.4.4]
    $id = slug((string)($in['id'] ?? '')); $path = studentPath($code, $id); if (!is_file($path)) fail('No such cadet.', 404);
    if ($action === 't_name') {
        $s = withLocks([cadetLock($code, $id)], static function () use ($path, $in) { $s = readJson($path); if (!$s) fail('No such cadet.', 404);
            if (!empty($in['ok']) && ($s['ship']['wants'] ?? '') !== '') $s['ship'] = ['name' => $s['ship']['wants'], 'wants' => '', 'status' => 'ok']; else $s['ship'] = ['name' => (string)($s['ship']['name'] ?? ''), 'wants' => '', 'status' => 'refused'];
            if (is_array($s['state'])) $s['state']['ship'] = $s['ship']['name']; writeJson($path, $s); return $s; });
        out(['ok' => true, 'ship' => $s['ship']]);
    }
    if ($action === 't_backups') { $s = readJson($path) ?? []; $list = []; foreach ($s['backups'] ?? [] as $i => $b) $list[] = ['n' => $i, 'at' => $b['at'], 'why' => $b['why'], 'summary' => $b['summary']]; out(['ok' => true, 'now' => $s['summary'] ?? null, 'backups' => $list]); }
    if ($action === 't_reset' || $action === 't_restore') {
        $what = $action === 't_restore' ? 'restore' : (string)($in['what'] ?? '');
        if ($what === 'remove') { withLocks([cadetLock($code, $id), claimLock($code)], static function () use ($path, $code, $id) { @unlink($path);
            $c = readJson(claimPath($code)); if ($c) { foreach ($c as $g => $who) if ($who === $id) unset($c[$g]); writeJson(claimPath($code), $c); } });      // the game they brought can be brought again by its real owner
            logLine("removed $code/$id"); out(['ok' => true]); }
        if (!in_array($what, ['number', 'game', 'restore'], true)) fail('Reset what?');
        withLocks([cadetLock($code, $id)], static function () use ($path, $what, $in) {
            $s = readJson($path); if (!$s) fail('No such cadet.', 404);
            if ($what === 'number') { $new = (string)($in['pin'] ?? ''); if (!preg_match('/^[0-9]{4}$/', $new)) fail('The new secret number needs 4 digits.'); $s['pin_hash'] = password_hash($new, PASSWORD_DEFAULT); $s['tries'] = 0; $s['locked_until'] = 0; }
            else {
                $take = null;
                if ($what === 'restore') { $n = (int)($in['n'] ?? -1); $b = $s['backups'] ?? []; if (!isset($b[$n])) fail('No such copy.', 404); $take = $b[$n]['state']; array_splice($b, $n, 1); $s['backups'] = $b;
                    [$take] = applyLedger($s, $take); }                                    // a card that left since this copy was kept stays gone; one that came stays
                if ($what === 'game') $s['ledger']['came'] = [];                       // a cleared game starts with no cards; a card that left still never comes back
                backup($s, $s['state'], $what === 'restore' ? 'before you brought back an older copy' : 'before you cleared it');
                $s['state'] = $take; $s['saved_at'] = $take ? date('c') : null; $s['summary'] = summary($take); if ($what === 'game') $s['codes_ok'] = [];
                $s['rev'] = (int)($s['rev'] ?? 0) + 1; $s['reset_at'] = microtime(true);       // an iPad that still shows the old game cannot save it over this one
            }
            writeJson($path, $s);
        });
        logLine("reset $what $code/$id"); out(['ok' => true]);
    }
}
fail('Unknown action.', 404);
