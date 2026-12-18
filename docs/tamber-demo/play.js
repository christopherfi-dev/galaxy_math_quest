'use strict';
const $=id=>document.getElementById(id),modal=$('modal'),card=$('card'),slot='gmq-tamber-demo-v2';
let s=fresh(),busy=false,walking=null,last='',hintStep=0,perch=false,glimmer=0,hero={},soundCtx,timer;
try{s=JSON.parse(localStorage.getItem(slot))||s}catch{}
function save(){try{localStorage.setItem(slot,JSON.stringify(s))}catch{}}
const here=r=>s.room===r,where=()=>ROOMS[s.room],has=k=>s.bag.includes(k),nameOf=r=>ROOMS[r].name.replace(/\b[a-z]/g,(a,i,t)=>t[i-1]==="'"?a:a.toUpperCase()).replace(' And ',' and '),art=k=>'art/'+k+(/^tp/.test(k)?'.png':'.webp');
function tone(hz=494,len=.18,delay=0){
 if(!s.sound)return;
 try{const a=soundCtx??=new AudioContext(),o=a.createOscillator(),g=a.createGain();a.resume();o.frequency.value=hz;o.connect(g).connect(a.destination);const t=a.currentTime+delay;g.gain.setValueAtTime(.085,t);g.gain.exponentialRampToValueAtTime(.0001,t+len);o.start(t);o.stop(t+len)}catch{}
}
function chime(){[392,494,587,784].forEach((v,i)=>tone(v,.55,i*.12))}
function note(t){if(!s.notes.includes(t)){s.notes.push(t);save()}}
function toast(t){clearTimeout(timer);$('toast').hidden=false;$('toast').textContent=t;timer=setTimeout(()=>$('toast').hidden=true,2400)}
const glyphs={bag:'M6 9V7a6 6 0 0 1 12 0v2M4 20V10q0-4 4-4h8q4 0 4 4v10q0 2-2 2H6q-2 0-2-2ZM8 21v-6h8v6M9 10h6',book:'M12 6Q7 2 2 4v16q5-2 10 1 5-3 10-1V4q-5-2-10 2v15',hint:'M9 18h6M10 22h4M9 15C9 12 5 12 5 8a7 7 0 0 1 14 0c0 4-4 4-4 7ZM12 15v-4l-2-2m2 2 2-2',menu:'M4 6h16M4 12h16M4 18h16',travel:'M21 3 3 10l8 3 3 8z',lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3M12 14v3',key:'M2 5h20v14H2zM6 10h.1m4 0h.1m4 0h.1m4 0h.1M8 15h8'};
function icon(k){return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+glyphs[k]+'"/></svg>'}
function btn(label,fn,css=''){const b=document.createElement('button');b.type='button';b.innerHTML=label;b.className=css;b.onclick=()=>{if(!busy)fn(b)};return b}
function tools(){
 const count=s.bag.length+s.stones.filter(z=>z==='bag').length;
 $('tools').replaceChildren(...[['bag','Bag',bag],['book','Field journal',journal],['hint','Get a clue',hint],['menu','Menu',menu]].map(([id,label,fn])=>{
 const b=btn(icon(id)+(id==='bag'&&count?'<b>'+count+'</b>':''),()=>{walking=null;fn()});b.title=label;b.setAttribute('aria-label',label);return b}))
}
function tell(t,actions=[],speaker='Field notes'){
 $('speaker').textContent=speaker;$('line').textContent=t||'You stop and look around.';$('acts').replaceChildren(...actions.filter(Boolean).map(a=>btn(...a)));
 if(actions.length){let b=btn(icon('key'),()=>{$('acts').replaceChildren();$('cmd').focus()});b.setAttribute('aria-label','Type a command');$('acts').append(b)}
}
function dismiss(){if(!busy)modal.close()}
function panel(title,section='Tamber',kind='',back=dismiss){
 walking=null;card.replaceChildren();modal.className=kind;
 const header=add('<div><small>'+section+'</small><h2 id="heading">'+title+'</h2></div>','', 'div');
 const x=btn('×',back,'close');x.setAttribute('aria-label','Close');header.append(x);
 modal.oncancel=e=>{e.preventDefault();if(!busy)back()};
 if(!modal.open)modal.showModal();modal.scrollTop=0
}
function add(txt,css='',tag='p'){const el=document.createElement(tag);el.innerHTML=txt;el.className=css;card.append(el);return el}
function row(...a){const r=add('','row','div');r.append(...a.filter(Boolean).map(x=>btn(...x)));return r}
const things={
 wrench:['Wrench','wrench','A steel wrench from KIS Station. It fits a loose bolt.'],stone:['Stone','stone_chip','A smooth grey stone, cool in your palm.'],bark:['Bark','bark_strip','The bark curls into a little tube.'],sap:['Sap','sap_smear','A drop of gold from the sunpine.'],needles:['Pine needles','pine_needles','They smell sharp and sweet.'],frost:['Frost','frost_pinch','Tiny crystals shine in the cold.'],chip:['Sap chip','tp3_chip','A chip of hard glowsap. It answers a hum.'],lantern:['Lantern','tp3_lantern_dark','A dark glass lantern. Sunlight might fill it.'],lit:['Sun lantern','tp3_lantern_full','Sunlight swirls inside.'],basket:['Basket','tp3_basket','A little woven basket.'],scrub:['Scrubbing stone','tp3_scrub','Worn smooth by the stream.'],top:['Humming top','tp4_top','A toy left on a sleeping shelf.'],pieces:['Channel pieces','tp4_ch3','Three lengths of stone. Water can run along them.'],spare:['Spare piece','tp4_ch1','Stone left over from the repair.'],tag:['Runner tag','tp6_tag','An old tag from the sledge.'],plug:['Warm plug','tp5_insert_warm','Four shares. Just the size of the socket beside the icy door.']};
function pic(k){return k==='spare'?'tp4_ch'+s.spare:things[k][1]}
function bag(){
 panel('Your bag','Cadet kit');const grid=add('','grid','div');
 for(const k of s.bag)grid.append(btn('<img alt="" src="'+art(pic(k))+'">'+things[k][0],()=>detail(k),'item'));
 const w=TMSTONE.filter((_,i)=>s.stones[i]==='bag');
 if(w.length)row(['Weights · '+w.join(', '),()=>{dismiss();if(here('tc10')||here('tc11'))lift();else tell('Use the marked weights at the Lift Well.')}]);
 if(!s.bag.length&&!w.length)add('Empty. Anything you drop will stay where you leave it.');
 if(s.card)row([TMCARD.n,reward,'gold'])
}
function detail(k){panel(things[k][0],'Your bag','',bag);add('<img src="'+art(pic(k))+'" class="detail" alt="">','','div');add(things[k][2]);row(['Use',()=>{dismiss();useItem(k)},'gold'],['Drop',()=>{dismiss();drop(k)}],['Back',bag])}
function take(k){
 if(has(k))return tell('You already have it.');
 if(s.found[k]&&!onGround(k))return tell(s.left[k]?'You left it at '+nameOf(s.left[k].room)+'.':'You already used it.');
 delete s.left[k];s.bag.push(k);s.found[k]=true;last='@'+k;tools();tone();save();tell('You put the '+things[k][0].toLowerCase()+' in your bag.',[['Use',()=>useItem(k)],['Drop',()=>drop(k)]],'In your bag')
}
function consume(k){s.bag=s.bag.filter(x=>x!==k);tools();save()}
function drop(k){
 if(!has(k))return tell('Which item do you want to put down?',[['Open bag',bag]]);
 if(perch)return tell('Climb down first so you can find it again.',[['Climb down',descend]]);
 if(k==='plug'&&!here('tc11'))return tell('The plug stays warm in your bag. Take it to the frozen door or return it to its holder.');
 if(k==='plug'){delete s.found[k];consume(k);return tell('The plug goes back in its holder.')}
 const pos=dropSpot();s.left[k]={room:s.room,...pos};consume(k);last='@'+k;tell('You leave the '+things[k][0].toLowerCase()+' on the ground at '+nameOf(s.room)+'.',[['Pick up',()=>take(k)]])
}
function useItem(k){
 if(!has(k))return tell('Check your bag.',[['Open bag',bag]]);
 if(k==='wrench'&&here('ts09')){s.tight=true;note('I tightened the loose runner on Lantern Road.');tone(330);save();return tell('You turn the bolt. The runner stops rattling.')}
 if(k==='pieces'&&here('tc03'))return water();
 if(k==='plug'&&here('tc09'))return melt();
 if(k==='lantern'&&here('ts03'))return cradle();
 if(k==='top'){chime();return tell('The top dances on its point. It sings lower and lower until it falls.')}
 if(['chip','lit','sap'].includes(k))return hum();
 tell(({wrench:'The wrench needs a bolt. You can hear a loose one on Lantern Road.',pieces:'These pieces could mend a channel. Listen for spilling water.',lantern:'Try a cradle on the Sun Terraces.',plug:'The plug is getting warmer. Find the icy door.'})[k]||things[k][2],[['Drop',()=>drop(k)]])
}
function reward(){panel('The Lantern Keepers','Tamber · Keepsake');add('<div class="reward"><small>'+TMCARD.id+'</small><img src="'+art('tp3_lantern_full')+'" alt=""><h3>'+TMCARD.n+'</h3><p>'+TMCARD.tx+'</p></div>','','div');row(['Keep exploring',dismiss,'gold'])}
function journal(){
 panel('Field journal','Tamber');add(s.seen.length+' places visited · '+(s.card?'1 card':'No cards yet'),'desc');
 for(const n of s.notes)add(n);
 if(!s.notes.length)add('I landed on Tamber on the last day before the Long Night. Where did the Oshari go?');
 for(const [k,l] of Object.entries(s.left))add(things[k][0]+' · '+nameOf(l.room),'desc');
 if(s.card)row([TMCARD.n,reward,'gold'])
}
function menu(){
 panel('Night Hall','Galaxy Math Quest · Tamber');add('Tap the ground to walk. Tap a thing to look closer. Drag the view sideways to see more. A magnifying glass marks something you can examine. The compass marks paths. The light bulb gives a clue.');
 add('Try “climb the tree”, “look behind the stone” or “drop wrench”. Tap another spot to change direction.','desc');
 row([s.sound?'Sound on':'Sound off',()=>{s.sound=!s.sound;save();tone();menu()}],['Start over',()=>{panel('Start a new visit?');add('This clears only your Tamber preview on this device.');row(['Keep playing',dismiss],['Start over',()=>{dismiss();s=fresh();perch=false;enter('ts02')},'gold'])}],['Resume',dismiss,'gold']);
 add('Private preview · Progress stays in this browser.','desc')
}

function blocked(r){
 if(here('ts10')&&r==='tc01'&&s.shut)return 'The slab closed behind you. The round doorway is open instead.';
 if(here('ts10')&&r==='tc12'&&!s.escaped)return 'The stone door is sealed from inside.';
 if(here('tc05')&&r==='tc12'&&!s.bar)return 'A bar holds the door shut on the far side.';
 if(here('tc06')&&r==='tc07'&&!s.locked)return 'The bridge is turning.';
 if(here('tc07')&&r==='tc09'&&!s.shutter)return 'The shutter is closed.';
 if(here('tc09')&&r==='tc12'&&!s.door)return 'Frost seals the door.';
 return ''
}
function ways(){return where().ways.filter(w=>!(here('ts10')&&(w[3]==='tc12'&&!s.escaped||w[3]==='tc01'&&s.shut)))}
function refresh(){
 $('title').textContent=nameOf(s.room);tools();
 $('routes').replaceChildren(...ways().map(w=>btn(icon(blocked(w[3])?'lock':'travel')+(w[3]==='tc01'&&here('ts10')?'Night Hall':nameOf(w[3])),()=>travel(w[3]))))
}
const messages={
 ts02:'Two paths lead to the Night Hall. The last sun of the Long Day glints on the tree.',
 ts05:'Wind makes the stone houses sing. One dome is silent.',
 ts06:'The stream is freezing over. Twin grooves in the road lead towards the hill.',
 ts03:'The Oshari stored sunlight here. A braided cord peeks out from a flat stone on the right.',
 ts09:'See the tracks in the stone? The Oshari hauled lanterns up this road to the hill.',
 ts10:'A spiral ramp curls into the hill. Warm mist rises from its dark mouth.',
 tc02:'A lantern for every sleeper. One still shines. A drip echoes from the arch on the right.',
 tc03:'Tunk. The bowl tips. Water spills through a gap instead of reaching the bridge.',
 tc04:'The keepers left their sledges here. On the back wall, three pieces of stone rest on a rack.',
 tc05:'You hear a chime across the chasm. A stone bench stands beside the grille.',
 tc06:'A gate blocks the bridge. The floor is dry where water once ran to the wheel.',
 tc07:'A shutter guards the Cold Store. Five little lights are carved above its lever.',
 tc09:'The icy door needs a warm plug from below. The lift uses weights. Try the balance on the left.',
 tc10:'The warm plug is down in the Deep Store. The keepers took stones to trade for the load they brought back.',
 tc11:'A warm plug glows on the right. Keepers left stones on the shelf in exchange for their cargo.',
 tc12:'A thin line of daylight shows above the stairs. Frost seals a stone locker beside them.'
};
function arrival(){
 if(here('tc11')&&has('plug'))return 'You have the warm plug. The lift waits behind you.';
 if(here('tc02')&&s.hum)return 'The lanterns glow where you hummed. The hall feels warmer.';
 if(here('tc03')&&s.water)return 'The mended channel carries water to the wheel at Bridge Landing.';
 if(here('tc04')&&s.found.pieces)return 'The rack is empty. Sledge tracks run towards the Lantern Wall.';
 if(here('tc06')&&s.locked)return 'The arms are locked in place. You can cross to the keeper’s ledge.';
 if(here('tc06')&&s.water)return 'Water turns the wheel. A lever stands in a counting ring, low on the left.';
 if(here('tc09')&&s.measured&&!s.door&&!has('plug'))return s.stones.includes('rack')?'The weights hang just above the balance. You can take them to the lift.':'You know your weight and have the stones. The lift is through the arch on the right.';
 if(here('tc09')&&s.door)return 'The plug glows beside the open door to the Service Passage.';
 if(here('tc09')&&has('plug'))return 'The warm plug fits the round socket beside the icy door.';
 if(here('tc12')&&s.escaped)return s.card?'The narrow locker is empty.':'Light pours down the stairs. The locker on your right has thawed.';
 if(here('ts10')&&s.escaped)return 'You made it out! The round doorway is open. Something glinted in the locker as you passed.';
 if(here('tc07')&&s.shutter)return 'The shutter stands open. Cold air spills across the floor.';
 return messages[s.room]||where().intro
}
function enter(r){
 const old=s.room;s.room=r;walking=null;hintStep=0;last='';$('bubble').hidden=true;
 if(!s.seen.includes(r))s.seen.push(r);
 const first=here('tc01')&&!s.shut;
 if(first)s.shut=true;
 if(here('ts10')&&old==='tc12'){s.escaped=true;note('I found a way out of the Night Hall.');chime()}
 save();refresh();scene(old);
 if(first){tone(77,1);return tell('Click. A stone sinks under your foot. A huge slab rolls across the entrance. There’s no handle on this side.',[['Listen',()=>{tone(150,.4);tell('Tunk… tunk… A sound like a bowl tipping comes from deep inside the hill. There must be another way out.')} ,'gold']],'Entrance ramp',true)}
 tell(arrival(),[],nameOf(r))
}
function travel(r){
 const way=ways().find(w=>w[3]===r);
 if(!way)return tell('There’s no direct path there. The routes at your feet show where you can go.');
 if(here('ts10')&&r==='tc01')return inspect('pit');
 if(here('tc12')&&r==='ts10')return inspect('hatch_opening');
 if(here('tc12')&&r==='tc05'&&!s.bar)return inspect('bar');
 if(blocked(r)){
  if(here('tc06'))return inspect('lever');
  if(here('tc07'))return shutter();
  if(here('tc09'))return inspect('socket');
  return tell(blocked(r))
 }
 moveTo(way[1],()=>enter(r),nameOf(r),r)
}
function findItem(str,keys){
 const aliases={needles:'needle|needles|pine needles',wrench:'spanner|tool',pieces:'pieces|channels|channel pieces',lit:'lantern|sun lantern',plug:'insert|warm plug',top:'toy|top',stone:'rock|stone chip',frost:'frost|ice'};
 return keys.find(k=>[k,things[k][0].toLowerCase(),...(aliases[k]||'').split('|').filter(Boolean)].includes(str))
}
function getObj(txt){
 let best=null,pts=0;for(const [id,syn] of where().items)for(const name of syn.split('|')){
 const score=name===txt?500:(' '+txt+' ').includes(' '+name+' ')?name.length:0;if(score>pts){pts=score;best=id}}
 if(pts===500)return best;
 if(here('tc03')&&/pipe|waterway|trough|repair|water channel/.test(txt))return 'channel3';
 if(here('tc04')&&/parts|pipe|channel/.test(txt))return 'rack';
 if(here('tc10')&&/lift|elevator/.test(txt)||here('tc11')&&/lift|elevator|platform/.test(txt))return here('tc10')?'platform':'landing11';
 if(here('tc09')&&/scale/.test(txt))return 'balance';
 if(here('ts10')&&/hall|entrance|down/.test(txt))return 'pit';
 if(/bark|roots?|tree|branches|needles/.test(txt)&&['ts01','ts02'].includes(s.room))return here('ts01')?'sunpines':'sunpine';
 if(here('ts03')&&/cord/.test(txt))return 'rest_stone';
 if(here('tc12')&&/stair|climb|exit/.test(txt))return 'stair12';
 return best
}
const loose={humming_top:'top',runner_tag:'tag',spare_lantern:'lantern',insert:'plug',holder:'plug',scrubbing_stone:'scrub',basket:'basket',chip:'chip',pieces:'pieces',rack:'pieces',frost:'frost',needles:'needles',sap:'sap',ground:'stone'};
function onGround(k){return s.left[k]?.room===s.room}
function present(k){return (k!=='lantern'||s.lanternSeen)&&(k!=='top'||s.mat)&&(k!=='tag'||s.runner)&&(k!=='chip'||s.sapOpen)&&!s.found[k]}
function climb(){
 if(!here('ts02')&&!here('ts01'))return tell('The tall sunpines are up at the fork.');
 note('From the branches I saw mist rising from the spiral ramp.');s.climbed=true;save();perch=true;walking=null;zoomTree();
 $('routes').replaceChildren();tell('From the high branches you see the frost mountains. A thread of mist rises from a hole in the hill. Both roads lead there.',[['Climb down',descend,'gold']],'Above the valley')
}
function descend(){perch=false;scene();refresh();tell('You slide down the rough trunk. Your gloves smell of sap.')}
function hum(){
 if(here('tc02')){s.hum=true;note('The lanterns answer a low hum.');save();chime();return tell('One lantern answers. Then another. A wave of gold runs across the wall.')}
 if(here('ts03')&&has('lantern'))return cradle();
 glimmer=performance.now()+2600;tone(196,.9);tone(294,1,.16);tell(here('ts05')?'The houses sing with you. Rust-red grains stir on the silent roof.':'A low note hangs in the air. For a moment the glowsap shines brighter.')
}
function house(){
 panel('Inside the dome','Humming Houses');add('<div class="hearth"><div class="flue"></div><img src="'+art('tp3_lantern_dark')+'" alt="Lantern"><div class="bench"></div></div>');
 let p=add('The dome hums around you. At the back is a sleeping shelf. The family’s cooking stone is cold.');
 row(['Hearth',()=>p.textContent='A hollow under the stone fits a lantern. No soot. The Oshari cooked with light.'],['Sleeping shelf',()=>{p.textContent='A reed mat has been folded very small. Three short scratches mark its edge.';note('The Oshari left a child’s mat behind.')}],['Hum',()=>{tone(220,.8);tone(330,.9);card.querySelector('.hearth img').src=art('tp3_lantern_full');p.textContent='A drop of glowsap wakes in the old lantern.'}],['Step outside',dismiss,'gold'])
}
function inspect(id,v='look',words=''){
 if(!id)return tell('I can’t tell which thing you mean. Try tapping it once.');
 if(id.startsWith('@')){const k=id.slice(1);return v==='take'?take(k):tell('Your '+things[k][0].toLowerCase()+' lies where you left it.',[['Take',()=>take(k)]])}
 last=id;const rec=where().items.find(t=>t[0]===id),label=(rec?.[1]||id).split('|')[0],named=label.charAt(0).toUpperCase()+label.slice(1);
 const act=(msg,a=[])=>tell(msg,a,named), k=loose[id], tree=['sunpine','sunpines','grooves','cuts'].includes(id);
 if(id==='runner_tag'&&here('ts09')&&s.runner&&!s.found.tag)return act(things.tag[2],[['Take',()=>take('tag')]]);
 if(id==='rest_stone'&&v==='behind'&&!s.found.lantern){s.lanternSeen=true;save();return inspect('spare_lantern')}
 if(id==='mats'&&v==='under'&&!s.found.top){s.mat=true;save();return inspect('humming_top')}
 if(['spare_sledge','sledges','sledge','runner'].includes(id)&&v==='under'&&!s.found.tag){s.runner=true;save();return inspect('runner_tag')}
 if(k&&!present(k)&&!['sap','ground','needles','frost','holder','rack'].includes(id))return act(onGround(k)?'It’s where you put it down.':has(k)?'It’s in your bag.':s.found[k]?'Only the mark it left remains.':'You can’t see one out in the open. Look for a hiding place.');
 if(['under','behind','in'].includes(v))return act(rec?.[{under:3,behind:4,in:5}[v]]||'There’s a little stone dust here.');
 if(here('tc09')&&['weight_rack','weight_stones'].includes(id)){
  if(!s.stones.includes('rack'))return act('The rack is empty. The stones are with you or at the lift.');
  const get=()=>{s.stones.fill('bag');tools();save();tone();tell('You pack nine weights. '+(s.measured?'The lift is through the arch on the right.':'Try the balance to find out what you weigh.')+'')};
  return v==='take'?get():act('Nine stone weights rest in the rack. Each has a different set of marks.',[['Take weights',get,'gold']])
 }
 if(v==='take'){
  if(tree&&/bark|needles|twig|branch/.test(words))return take(/bark/.test(words)?'bark':'needles');
  if(k&&(present(k)||onGround(k)||has(k)))return take(k);
  if(/stone|rocks?|slab/.test(words))return take('stone');
  if(/water|pool|stream/.test(words))return act('It runs between your fingers, cold enough to sting.');
  return act('You give it a tug. It stays where it is.')
 }
 if(v==='touch')return act(tree?'The grooves catch your glove. Cold sap sticks to it.':id==='pool'?'The water ripples out to the stone lip.':'You feel the '+label+'. '+(rec?.[2]||'It is cool to the touch.'));
 if(tree&&['grooves','cuts'].includes(id))return act(rec[2],[['Climb',climb]]);if(tree)return v==='climb'?climb():act(/roots?/.test(words)?rec[3]:rec[2],[['Climb',climb],['Look closer',()=>inspect(here('ts01')?'cuts':'sap')]]);
 if(id==='sap'&&s.found.sap&&s.found.chip)return act('A fresh bead is forming in the cut.');
 if(id==='sap'){const chip=()=>{s.sapOpen=true;save();inspect('chip')};return act('Cold sap runs down the trunk. A hard drop glows at the end.',[!s.found.sap&&['Collect sap',()=>take('sap')],...(!s.found.chip?[['Break off a chip',chip]]:[])])}
 if(id==='rest_stone'&&s.found.lantern)return act('The cord is gone. A narrow gap shows behind the stone.');if(id==='rest_stone')return act('A braided cord disappears behind a flat stone.',search(id));
 if(id==='mats')return act('One mat has a small bump at the back.',search(id));
 if(id==='spare_sledge'||id==='sledges')return act(rec[2],search(id));
 if(id==='sledge'||id==='runner')return act(s.tight?'The runner is steady.':'Something taps beneath the runner. One bolt is loose.',search(id));
 if(['domes','doorway','silent_dome'].includes(id))return v==='enter'?house():act(rec[2],[['Step inside',house],['Hum',hum]]);
 if(['pit','mist','steps10'].includes(id))return s.shut?act('The slab blocks the bottom of the ramp.'):act('A ramp spirals into the Night Hall. Warm air rises from the dark.',[['Go down',()=>enter('tc01'),'gold'],['Stay here',()=>tell('Mist curls around your boots.')]]);
 if(id==='outlet'&&here('ts10')&&s.escaped)return enter('tc12');
 if(['lantern_wall','lanterns','curl_lantern','columns'].includes(id))return act(s.hum?'A thousand little lights glow.':'You hear a low note inside a lantern. Its light rises and falls with the sound.',[['Hum',hum]]);
 if(['channel3','gap3','puddle','bowl_pivot','drip_lip','tipping_bowl'].includes(id))return water();
 if(['lever','ring','model','near_arm','gate','gate_frame','collars','wheel','far_arm','flap'].includes(id))return bridge();
 if(['shutter7','shutter_lever','low_doorway','stepping','panel7'].includes(id))return shutter();
 if(here('tc09')&&['post','balance'].includes(id))return balance();
 if(['socket','frost_door'].includes(id))return melt();
 if(here('tc10')&&!['bench10','walls','floor','glow'].includes(id)||['landing11','exchange_shelf'].includes(id))return lift();
 if(id==='bar'||id==='barred_door'){s.bar=true;save();refresh();return act('You lift the heavy bar. The door swings open to the Listening Nook.')}
 if(['stair12','hatch_opening'].includes(id))return act('You lift the hatch. Sunlight reaches the locker and its frost starts to melt.',[['Climb out',()=>enter('ts10'),'gold']]);
 if(id==='locker'){if(!s.escaped)return act('Ice fastens the locker shut. A thin line of sunlight shows above the stairs.');if(!s.card){s.card=true;save();tools();chime();note('I opened the keepers’ locker.')}return reward()}
 if(id==='working_cradle'||id==='cradles')return has('lantern')?cradle():act(rec[2],search(id));
 if(id==='holder'&&s.found.plug)return act('The holder is empty. Check your bag.');
 if(k&&(s.found[k]||s.left[k]))return act(k==='pieces'?'The rack is empty.':rec?.[2]||'Only a hollow remains.');
 if(k&&present(k))return act(k==='plug'?'The warm plug weighs four shares.':rec?.[2]||things[k][2],[['Take',()=>take(k)],['Leave',()=>tell('You leave it where it is.')]]);
 if(id==='pool')return act('A bowl tips with a tunk. '+(s.water?'The water runs on towards the chasm.':'Water spills through a broken channel.'),[['Examine channel',water]]);
 if(id==='chimes'){tone(700);tone(440,.5,.2)}
 return act(rec?.[2]||'You look closer at the stonework.',rec?search(id):[])
}
function search(id){return ['Under','Behind','Inside'].map((n,i)=>[n,()=>inspect(id,['under','behind','in'][i])])}


function hint(){
 const r=s.room,tip={
 ts01:'Head back to Sunpine Fork. Both low paths lead to the hill.',
 ts02:'The terraces lead to Lantern Road. The houses lead to the Washing Stones. Both paths reach Spiral Approach.',
 ts03:'Look behind the flat stone on the right, or follow Lantern Road to the hill.',
 ts05:'Step into a dome, or take the path to the Washing Stones.',
 ts06:'Follow the tracks to Spiral Approach.',ts09:'Follow the road to Spiral Approach.',ts10:s.escaped?'Go back into the Service Passage. Check the tall locker.':'Touch the misty hole to enter the Night Hall.',
 tc01:'Walk through the right arch to the Lantern Wall.',tc02:s.water?'Go through Shelves and Pool to Bridge Landing.':has('pieces')?'Take the pieces to Shelves and Pool.':'Look in the Sledge Bay for spare parts.',
 tc03:s.water?'Follow the water to Bridge Landing.':has('pieces')?'Touch the broken channel to the right of the pool.':'Go back to the Lantern Wall and try the Sledge Bay.',
 tc04:has('pieces')?'Take the pieces through the Lantern Wall to Shelves and Pool.':'Look at the rack on the back wall.',
 tc05:'Bridge Landing overlooks the chasm.',tc06:s.locked?'Cross to Keeper’s Ledge.':s.water?'Touch the lever near the left edge of the floor.':'Follow the dry channel back to Shelves and Pool.',
 tc07:s.shutter?'Go to the Cold Store.':'Try the lever by the right door.',
 tc09:s.door?'Go through the open door to the Service Passage.':has('plug')?'Touch the socket beside the frozen door.':!s.measured?'Stand on the balance by the left post.':s.stones.includes('rack')?'Take the weights just above the balance.':'Take the lift down to find a warm plug.',
 tc10:'Check your weight in the Cold Store. Keep something in your bag to trade below.',tc11:has('plug')?'The plug adds weight. Leave stones on the shelf to make up for it.':'Look in the glowing holder on the right.',
 tc12:s.escaped?'Try the locker on the right.':'Climb the stairs. The locker needs sunlight.'
 };
 tell(perch?'Climb down to return to the path.':!s.water&&s.left.pieces?'You left the channel pieces in '+nameOf(s.left.pieces.room)+'.':tip[r],[],'A clue')
}
function cradle(a=0){
 panel('The sun cradle','Sun Terraces');
 add('<div class="suntray"><img style="transform:rotate('+(-28+a*14)+'deg);filter:brightness('+(.7+.35*a)+')" src="'+art('tp3_lantern_dark')+'"></div>','','div');
 add(['The shadow stretches past the rim.','The shadow is shorter.','The sun is right over the glass.'][a]);
 row(['Turn left',()=>cradle(Math.max(0,a-1))],['Turn right',()=>cradle(Math.min(2,a+1))],['Hum',()=>{if(a<2){tone(150);return add('The sound fades. The glass is still in shadow.')}dismiss();consume('lantern');s.bag.push('lit');s.found.lit=true;tools();save();chime();note('I filled a lantern with the last sunlight.');tell('Gold pours into the glass. The lantern is warm in your bag.')},'gold'])
}
function command(raw){
 walking=null;
 const txt=raw.toLowerCase().replace(/[^\w\s]/g,'').replace(/\b(please|can i|could i|i want to|i|the|a|an|my|some)\b/g,' ').replace(/\s+/g,' ').trim();
 if(!txt)return raw.trim().toLowerCase()==='i'?bag():undefined;
 if(/^((open|check|look in) )?(bag|inventory|pack|backpack|stuff|i)$/.test(txt)||raw.trim()==='i')return bag();
 if(/^(help|hint|clue|what now)/.test(txt))return hint();
 if(/^(journal|log|notes)/.test(txt))return journal();
 if(/^hum|^sing/.test(txt))return hum();
 if(perch)return /down|descend|return/.test(txt)?descend():tell('The valley lies below you. Mist curls above the hill.',[['Climb down',descend]]);
 if(/^(look|look around|where am|l|explore)$/.test(txt))return tell(arrival());
 if(/^(leave|walk away|never mind|cancel)$/.test(txt))return tell('You step back.');
 if(/^climb( up)?( tree| sunpine| pine)?$/.test(txt))return climb();
 const m=txt.match(/^(look underneath|look under|search under|look behind|search behind|look inside|look in|look at|pick up|put down|go into|go in|walk into|walk to|go to|head to|go|walk|move|run|head|enter|under|behind|inside|in|touch|feel|take|get|collect|grab|drop|leave|use|wear|eat|climb|fix|repair|pull|open|turn|read|search|examine|inspect|check|look|x)\b\s*/);
 const verb=m?.[1]||'',obj=txt.slice(m?.[0].length||0).replace(/^at /,'').replace(/ up$/,'');
 const v=/under/.test(verb)?'under':/behind/.test(verb)?'behind':/^(look in|in)/.test(verb)?'in':/^(take|pick up|get|grab|collect)/.test(verb)?'take':/drop|leave|put down/.test(verb)?'drop':/feel|touch/.test(verb)?'touch':/walk into|go in|enter/.test(verb)?'enter':verb;
 let k=findItem(obj.split(' on ')[0],[...s.bag,...Object.keys(s.left).filter(onGround)]);
 if(obj==='it'&&last.startsWith('@'))k=last.slice(1);
 if(v==='drop')return drop(k);
 if(k&&onGround(k))return inspect('@'+k,v);
 if(k&&has(k)&&!['under','behind','in'].includes(v))return v==='take'?take(k):v==='use'?useItem(k):detail(k);
 if(where().out&&!here('ts10')&&/night hall|spiral approach/.test(obj)&&/go|walk|head|enter/.test(verb))return travel(({ts01:'ts02',ts02:'ts03',ts03:'ts09',ts05:'ts06',ts06:'ts10',ts09:'ts10'})[s.room]);
 if(here('ts05')&&/house|dome|inside/.test(obj)&&/go|enter|walk|run|step/.test(verb))return house();
 if(here('ts10')&&/night hall|pit|down|ramp/.test(obj))return inspect('pit');
 if(here('tc11')&&/^(?:go |ride |climb )?up$|^ride/.test(txt))return lift();
 if(here('tc10')&&/down|ride/.test(txt))return lift();
 if(here('tc09')&&/weights?\b|stones/.test(txt))return inspect('weight_stones',v);
 if(here('tc09')&&/weigh|balance|scale/.test(txt))return balance();
 if(here('tc03')&&/fix|mend|repair/.test(txt))return water();
 if(here('tc06')&&/bridge|lever/.test(txt))return bridge();
 if(here('tc07')&&/shutter|lever/.test(txt))return shutter();
 if(here('ts09')&&/tighten|repair|fix/.test(txt))return useItem('wrench');
 const dir={north:'back',up:'back',south:'bottom',down:'bottom',west:'left',east:'right',n:'back',s:'bottom',e:'right',w:'left'}[obj]||obj;
 if(!verb||/^(go|head|walk|enter|move|run|climb)/.test(verb)){
 const way=ways().find(w=>w[2]===dir||obj.length>=3&&nameOf(w[3]).toLowerCase().replace(/'/g,'').includes(obj));
 if(way)return travel(way[3]);
 if(/^(go|walk|enter|move|run|head)$/.test(verb)&&!obj)return tell('Where to? Choose a path below the scene.');
 }
 let id=(obj==='it'||!obj)?last:getObj(obj);
 if(here('tc04')&&/rack|piece/.test(obj))id='rack';
 if(here('ts03')&&/stone|rock/.test(obj))id='rest_stone';
 if(v==='take'&&/^(stone|rock|frost|ice)$/.test(obj)&&where().out)return take(/stone|rock/.test(obj)?'stone':'frost');
 if(!id)return tell('I’m not sure what you mean. Try pointing to it, or name one thing here.');
 return inspect(id,v,obj)
}
$('type').onsubmit=e=>{e.preventDefault();const t=$('cmd').value;$('cmd').value='';$('cmd').blur();command(t)};

