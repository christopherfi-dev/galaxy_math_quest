// Run from checks/kis01 with Node, the guest file as argv[2], and --previous for the earlier choice.
// Direct branch probe with synthetic story and radio, real guest functions including tOfferChoices,
// and GMQWorld. JSON round trip at boundaries. No rendering or walking.
const fs=require('fs'), assert=require('node:assert/strict');
const host=require(process.cwd()+'/../../mechanics/world.js');
const code=fs.readFileSync(process.argv[2],'utf8');
function part(a,b){
 const i=code.lastIndexOf(a),j=code.indexOf(b,i);
 assert(i>=0&&j>i,a); return code.slice(i,j);
}
const rooms=fs.readFileSync('discoveries/rooms.js','utf8');
const spec=Function(rooms+';return definition()')();
const run=Function('world','radioCrew',rooms+'\n'+
 'let s=world.state, held=world.held, selected=null, leave=["Leave",idle], ShuttleRepair={complete(){return false}},repair={};\n'+
 'let current={}; function save(){} function show(){} function signalJo(){} function idle(){say("")} function picture(){} function family(){} function mugChoice(){} function askBeaAboutSignal(){};\n'+
 part('function tOfferChoices(btns){','\n}')+'}\n'+
 'function say(text,choices=[]){world.cancel();current={text,choices:choices.some(b=>b[0]==="Leave")?choices:tOfferChoices(choices)}} function button(k,f){current.choices.push([k,f])};\n'+
 part('function give(id,k){','function reach(success)')+
 part('function touch(id){','function lunch()')+
 part('function bea(){','function fieldReport()')+
 part('function meetJo(){','function inspectPad()')+
 'return {meetJo,bea,use,s,radioCrew,get:()=>current,labels:()=>current.choices.map(i=>i[0]),tap:label=>{const ans=current.choices.find(i=>i[0]===label);if(!ans)throw Error(label+JSON.stringify(current));ans[1]()}}');
let count=0;
for(const reply of ['voice','taps'])for(const when of ['before','kept','accepted'])for(const photo of [false,true]){
 const radio={reply:''}; let game=run(host.create(spec),radio);
 function reload(){game=run(host.create(spec,JSON.parse(JSON.stringify(game.s))),radio)}
 function jo(){
  game.meetJo();
  const labels=game.labels();
  assert(labels.length<=5&&labels.includes('Leave'));
  assert.equal(labels.includes('The old photo'),!!game.s.seenPhoto);
  assert.equal(labels.includes('Earth answered!'),!!radio.reply);
  assert.equal(labels.includes('Tell me about it'),!!game.s.handed.length);
  assert.equal(labels.includes('Voltara'),!!game.s.gift);
  if(radio.reply){
   game.tap('Earth answered!');
   assert(game.get().text.includes(reply==='taps'?'tapped twice':'Voltara'));
   game.tap('Back');
  }
  if(game.labels().includes('More questions'))game.tap('More questions');
  for(const item of ['Your first ship?','Why two taps?','How do I fly mine?'])assert(game.labels().includes(item));
  game.tap('Your first ship?');game.tap('Who flew with you?');
  assert(!game.get().text.includes('Bea'));
  game.tap('Back');
  if(game.labels().includes('More questions'))game.tap('More questions');
  game.tap('Why two taps?');assert(game.s.knowsKnock);
 }
 jo(); game.s.taken.keepsake=true;game.s.seenPhoto=photo;reload();
 if(when==='before')radio.reply=reply;
 jo();game.use('keepsake','jo');game.tap('Not now');reload();assert(game.s.pocket.includes('keepsake'));
 game.use('keepsake','jo');game.tap('Give it back');game.tap('Tell me about it');game.tap('Keep it, Jo');reload();
 assert(!game.s.pocket.includes('keepsake')&&game.s.handed.length===1);
 if(when==='kept')radio.reply=reply;
 jo();game.meetJo();game.tap('Tell me about it');game.tap('Yes, please');reload();
 assert(game.s.gift&&game.s.pocket.filter(x=>x==='keepsake').length===1&&!game.s.handed.length);
 if(when==='accepted')radio.reply=reply;
 jo();game.meetJo();game.tap('Voltara');assert(game.get().text.includes('river'));
 if(photo){
  game.meetJo();game.tap('The old photo');game.tap('Who took the picture?');assert(game.get().text.includes('Bea'));
  game.s.room='mess';game.bea();game.tap('The old photo');game.tap('Can I take your picture?');
  assert(game.get().text.includes('where will you be?'));
  const choices=game.labels(), action=choices[0];
  if(process.argv.includes('--previous'))assert.deepEqual(choices,['Take a photo','Maybe later','Leave it here']);
  else assert.deepEqual(choices,['Set the timer','Maybe later']);
  if(count===1)console.log('Bea:',game.get().text,'\nChoices:',choices);
  game.tap('Maybe later');reload();assert(!game.s.newPhoto);
  game.bea();game.tap('The old photo');game.tap('Can I take your picture?');game.tap(action);reload();
  assert(game.s.newPhoto);game.bea();game.tap('The old photo');game.tap('Old photo');game.tap('New photo');
  game.s.room='dock';jo();
 }
 console.log('PASS',++count,reply,when,photo?'old photo left, invitation deferred, both photos saved':'no photo');
}
