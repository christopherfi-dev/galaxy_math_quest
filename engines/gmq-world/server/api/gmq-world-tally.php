<?php
/* Read only. The enclosing API authenticates the session and supplies the class.
   Use the existing server's own result log, never a client-supplied ranking. */
function tallyClassScores(string $code, string $id, array $class): array {
    if (empty($class['board']) || ($class['show'] ?? 'cadet') === 'ship') {
        return ['ok'=>true,'paused'=>true];
    }
    $rows = []; $created = [];
    foreach (cadetsOf($code) as $s) {
        $key = $s['id'] ?? null;
        if (!is_string($key) || empty($s['name'])) continue;
        $created[$key] = strtotime($s['created'] ?? '') ?: 0;
        $state = is_array($s['state'] ?? null) ? $s['state'] : [];
        $crew = 0;
        foreach (is_array($state['log'] ?? null) ? $state['log'] : [] as $line) {
            if (!is_array($line) || ($line['result'] ?? '') !== 'won') continue;
            if (in_array($line['what'] ?? '', ['A game of cards with Chief Nok','A game of cards with Ada','A game of cards with Teo','A game of cards with Ravi'],true)) ++$crew;
        }
        $rows[$key] = ['cadet'=>liveName($s, $class)['cadet'], 'crew'=>$crew, 'live'=>0, 'me'=>$key === $id];
    }
    $seen = [];
    foreach (glob(liveDir($code).'/log-*.jsonl') ?: [] as $file) {
        $fp = @fopen($file,'rb');
        if (!$fp) continue;
        while (($line = fgets($fp)) !== false) {
            $m = json_decode($line,true);
            if (!is_array($m) || ($m['status'] ?? '') !== 'over' || !empty($m['refund'])) continue;
            $bid = $m['id'] ?? null; $seats = $m['seats'] ?? [];
            if (!is_string($bid) || $bid === '' || isset($seen[$bid]) || !is_array($seats) || count($seats)!==2) continue;
            $w = $m['result']['winner'] ?? null;
            if (!in_array($w,[0,1],true) || !empty($m['result']['one_side'])) continue;
            if (($m['reports'][0]['winner'] ?? null) !== $w || ($m['reports'][1]['winner'] ?? null) !== $w) continue;
            if (!is_string($seats[0] ?? null) || !is_string($seats[1] ?? null) || $seats[0] === $seats[1]) continue;
            $winner = $seats[$w];
            if (!isset($rows[$winner]) || (strtotime($m['started'] ?? '') ?: 0) < $created[$winner]) continue;
            $seen[$bid] = true; ++$rows[$winner]['live'];
        }
        fclose($fp);
    }
    return ['ok'=>true,'rows'=>array_values($rows)];
}
