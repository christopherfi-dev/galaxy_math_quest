// Run after npm ci --prefix checks/tally07/php-test. Never reads a real save.
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const req = createRequire(new URL('../php-test/package.json', import.meta.url));
const {PHP} = req('@php-wasm/universal');
const {loadNodeRuntime} = req('@php-wasm/node');
const {gmqBattleCount} = req('../../../engines/gmq-world/server/battle-count.js');
const read = p => readFileSync(new URL('../../../'+p, import.meta.url),'utf8');
const game = read('docs/next/index.html');
const shared = read('engines/gmq-world/server/battle-count.js');
assert.equal(game,read('prototypes/kis_station_sketch.html'));
assert.equal(game.split('/* ===== GMQ BATTLECOUNT: start ===== */\n')[1].split('/* ===== GMQ BATTLECOUNT: end ===== */')[0], shared);
assert(!/trail[-_]demo[-_]gmq|S\.caseStart|<meta name="gmq-api"/.test(game));
assert(game.includes("const KEY = 'gmq-station-sketch-v6'"));
const php=new PHP(await loadNodeRuntime('8.3',{emscriptenOptions:{processId:1}}));
php.writeFile('/count.php',read('engines/gmq-world/server/api/gmq-world-count.php'));
const old={what:'A game of cards with Chief Nok'};
const pool=[[],[old],[old,old],[{...old,crewGame:true}],[{what:'A game of cards with Ada'}],[old,{...old,crewGame:true}]];
const cases=[];
for (let i=0;i<120;i++) {
 const tasks = Array.from({length:i},(_,k)=>({what:'Task '+k}));
 for (const [n,extras] of pool.entries()) {
  const state={log:tasks.concat(extras),bat:{used:i%8}};
  const js=gmqBattleCount(state, i%6);
  assert.equal(js.jobs,i+Number([1,2,5].includes(n)));
  cases.push({state,live:i%6,js});
 }
}
php.writeFile('/test.json', JSON.stringify(cases));
const result = await php.run({code:`<?php require '/count.php';
$out = []; foreach(json_decode(file_get_contents('/test.json'),true) as $r)
 $out[] = battleCount($r['state'],$r['live']);
echo json_encode($out);`});
assert.deepEqual(JSON.parse(result.text),cases.map(c=>c.js));
console.log('PASS shared counter, preview and prototype. PHP agrees on '+cases.length+' legacy and new crew histories.');
process.exit(0); // release the in-memory PHP runtime
