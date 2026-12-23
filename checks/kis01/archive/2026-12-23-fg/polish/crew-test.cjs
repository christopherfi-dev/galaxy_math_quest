// Exercise the reply functions in the exported guest with each set of completed jobs.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const game = fs.readFileSync(__dirname+'/../Station.html','utf8')
const replies = fs.readFileSync(__dirname+'/crew.js','utf8').trim()
assert(game.includes(replies))
let choices, rescued, status = {}, done = {}
const world = vm.createContext({
 S:{done}, PVER:{Shield:[['Sun shield']]}, rescueStarted:()=>rescued,
 shieldCourse:{state:()=>status,count:()=>Object.values(done).filter(Boolean).length},
 tSay:(text,opts=[])=>{choices=opts.map(([s])=>s);console.log(text,choices)}
})
vm.runInContext(replies,world)
for (let n=0;n<8;n++) {
 done.calib=!!(n&1)
 done.battle=!!(n&2)
 done.grid=!!(n&4)
 for(rescued of [false,true]){
  console.log(done,{rescued})
  const answer=world.joShieldAnswer()
  console.log(answer)
  assert(!answer.includes('Ask Jo'))
  if(!done.calib)assert.equal(answer.includes('monitor'),rescued)
  if(n===7){assert(answer.includes('four shields'));continue}
  world.helpRae()
  assert.equal(choices.includes('The little ship'),!done.battle)
  assert.equal(choices.includes('The mechanic'),!done.grid)
 }
}
status.choice={i:0}
assert.match(world.joShieldAnswer(),/fit it/)
status.added=true
assert.match(world.joShieldAnswer(),/Sun shield/)
console.log('PASS Jo and Rae before and after rescue, remaining jobs, chosen and fitted shield')
