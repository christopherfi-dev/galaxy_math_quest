<?php
/* Ship names, picked from a list. [Source: Marc, 29 November 2026: "We can give the random choices for their ship name"; a generator
   "that give them a TON of names to choose from"; in class, classmates see "Cadet" and a first name; outside the class, only ship names.]
   - A name is one word from "first" and one from "second" in shipnames.json (60 x 60), less the pairs in "never" and the pairs whose two
     words start with the same four letters (Cosmic Cosmos). About 3,580 names. Every pair is read by the server's name check
     (checks/server_shipnames_check.py), and the words were chosen to be original, kind and easy to read.
   - The game shows three at a time (ship_offer), and "show me three more". A child taps one (ship_pick). No typing, so the teacher no
     longer approves each name. Two cadets in one class never have the same ship name.
   - Pure functions: no file but shipnames.json is read, so the check can run them alone. */
function shipList(): array {
    static $d = null; if ($d !== null) return $d;
    $j = json_decode((string)@file_get_contents(__DIR__ . '/shipnames.json'), true);
    $d = ['first' => [], 'second' => [], 'never' => [], 'version' => 0];
    if (is_array($j)) $d = ['first' => array_values(array_filter((array)($j['first'] ?? []), 'is_string')), 'second' => array_values(array_filter((array)($j['second'] ?? []), 'is_string')),
        'never' => array_map('strtolower', array_values(array_filter((array)($j['never'] ?? []), 'is_string'))), 'version' => (int)($j['version'] ?? 0)];
    return $d;
}
function shipPairOk(string $a, string $b): bool {
    return strtolower(substr($a, 0, 4)) !== strtolower(substr($b, 0, 4)) && !in_array(strtolower("$a $b"), shipList()['never'], true);
}
/* The list's own spelling of a name, or null when it is not on the list. Letters only, any case, any spaces: "swift  comet", "SwiftComet". */
function shipNameFind(string $typed): ?string {
    $t = strtolower(preg_replace('/[^A-Za-z]/', '', $typed) ?? ''); if ($t === '') return null;
    foreach (shipList()['first'] as $a) { $la = strtolower($a); if (strpos($t, $la) !== 0) continue;
        foreach (shipList()['second'] as $b) if ($la . strtolower($b) === $t && shipPairOk($a, $b)) return "$a $b"; }
    return null;
}
/* $n names that are on the list and not taken (lower case names in $taken), with no word twice among them. Random. */
function shipNameOffer(array $taken, int $n = 3): array {
    $l = shipList(); $f = $l['first']; $s = $l['second']; if (!$f || !$s) return [];
    $taken = array_flip(array_map('strtolower', $taken)); $out = []; $usedA = []; $usedB = [];
    for ($try = 0; $try < 400 && count($out) < $n; $try++) {
        $a = $f[random_int(0, count($f) - 1)]; $b = $s[random_int(0, count($s) - 1)];
        if (isset($usedA[$a]) || isset($usedB[$b]) || !shipPairOk($a, $b) || isset($taken[strtolower("$a $b")])) continue;
        $out[] = "$a $b"; $usedA[$a] = 1; $usedB[$b] = 1;
    }
    return $out;
}
