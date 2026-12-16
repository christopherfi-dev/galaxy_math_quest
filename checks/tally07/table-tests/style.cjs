// Run only against trusted local Tally 07 source.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert');
const src=fs.readFileSync(process.argv[2],'utf8');
const txt=src.split('/*PAGE-BEGIN*/')[1].split('/*PAGE-END*/')[0];
const html=JSON.parse(txt);
const data=JSON.parse(html.split('<script id="carddata" type="application/json">')[1].split('</script>')[0]);
const B=vm.runInNewContext('var GMQBattle='+html.split('var GMQBattle=')[1].split('/* ENGINE-END */')[0]+'\n GMQBattle');
B.load(data);
const N=250,k=['nok','teo','ada','ravi'];
let summary=k.map(()=>({attack:0,defence:0,spy:0,maxRounds:0}));
let diff=k.map(()=>0),sets=new Set();
for(let seed=1;seed<=N;seed++){
 let base;
 k.forEach((style,i)=>{
  const c=summary[i],sh=B.practiceShip(),deck=B.practiceDeck();
  const bat=B.newBattle({...B.defaults(),tableStyle:style},sh.slice(),sh.slice(),seed,[deck.slice(),deck.slice()],[[],[]]);
  for(let n=0;n<500&&!bat.over;n++)B.autoRound(bat);
  assert(bat.over,'unfinished '+style+' '+seed);
  c.maxRounds=Math.max(c.maxRounds,bat.log.length);
  const first=bat.log[0].card[1],v=B.card(first).type;
  c[v]=(c[v]||0)+1;
  if(!i)base=first;
  if(first!==base)diff[i]++;
 });
}
console.log('First move by each crew member, same starting conditions for '+N+' seeds.',k,summary,'changed from Nok',diff);
assert(diff.slice(1).every(Boolean));

