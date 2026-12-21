'use strict';
const $=id=>document.getElementById(id), spec=definition(), key='kis-between-flights-v1';
let old;
try{old=JSON.parse(localStorage.getItem(key))}catch{}
const world=GMQWorld.create(spec,old),s=world.state;
const held=world.held;
let selected=null;
function save(){
 try{localStorage.setItem(key,JSON.stringify(s))}catch{$('save').textContent='Story trial · This tab only'}
}
function button(text,fn,panel=$('actions'),gold=false){
 const b=document.createElement('button');
 b.textContent=text;b.onclick=fn;if(gold)b.className='gold';
 panel.append(b);return b;
}
function say(text,choices=[]){
 world.cancel();selected=null;
 $('msg').textContent=text;$('actions').replaceChildren();
 for(const [label,act,gold] of choices)button(label,act,undefined,gold);
}
function idle(){say('Tap something you notice.')}
const leave=['Leave',idle];
function show(){
 save();
 document.querySelector('h1').textContent=names[s.room];
 const scene=$('scene');
 scene.innerHTML=wall(s.room);
 for(const [id,name,kind,x,y,w,h] of views[s.room]){
   const picture=art(kind,s);
   if(!picture)continue;
   const b=button('',()=>touch(id),scene);
   b.id='spot-'+id;b.setAttribute('aria-label',id==='print'?'Old photo':id==='loose'&&s.moved?'Steps':id==='mine'&&s.mug?s.mug+' mug':id==='poster'&&s.light?'Light switch':name);
   b.style.cssText='left:'+100*x/620+'%;top:'+100*y/290+'%;width:'+100*w/620+'%;height:'+100*h/290+'%';
   b.innerHTML=svg(picture);
 }
 const nav=document.querySelector('nav');nav.replaceChildren();
 for(const [dir,spot] of Object.entries(world.edges[s.room])){
   const to=spot.exit.to;
   if(to==='club'&&!s.unlocked||to==='tunnel'&&s.room==='dock'&&!s.seen.includes(to)||to==='store'&&!s.seen.includes(to))continue;
   button(names[to],()=>go(spot),nav).dataset.go=to;
 }
}
function go(spot){
 const to=spot.exit.to;
 if(to==='tunnel'&&s.room==='dock'&&(!s.light||!s.moved))return say('It’s too dark to see the next step. There’s a lamp down there, but it’s off.');
 if(to==='power'&&!s.loaded)return say('The trolley is in the way. The lift is still here.');
 if(!world.canPass(spot.id)||to==='club'&&!s.unlocked)return say('It’s locked.');
 s.room=to;if(!s.seen.includes(to))s.seen.push(to);
 show();idle();
}
$('map').onclick=()=>{
 say(s.scanned?'Gold stars mark rooms with things left to find.':'You are in the '+names[s.room]+'.',[['Close',idle]]);
 const deck=document.createElement('div');deck.id='deck';
 const cells=world.deck().filter(c=>c.id!=='club'||s.seen.includes('club'));
 deck.style.gridTemplateColumns='repeat('+Math.max(...cells.map(c=>c.column))+',minmax(0,1fr))';
 for(const c of cells){
   const el=document.createElement('div'),w=c.width||1;
   el.style.gridArea=c.row+' / '+(c.column-w+1)+' / span 1 / span '+w;
   el.className=[c.here?'here':'',w===2?'wide':'',c.id==='nav'&&!s.loaded?'gate':'',...c.links.map(l=>l.dir)].join(' ');
   el.dataset.room=c.id;
   const finds=spec.rooms[c.id].spots.some(o=>o.item&&!s.taken[o.item]);
   el.textContent=names[c.id]+(s.scanned&&finds?' ★':'');deck.append(el);
 }
 $('actions').prepend(deck);
};
function offer(id,what){
 const item=world.here(id).item;
 if(s.taken[item])return say({
   magnet:'The locker is empty. You took the magnet.',
   key:'You already picked up the steel key.',
   card:'You took the key card. You can see right through the bars now.',
   chart:'The drawer is empty. You took the star chart.',
   badge:'Only dust is left in the chest. You took the badge.'
 }[item]||'You already picked up the '+labels[item].toLowerCase()+'.');
 say(what,[['Take',()=>{if(world.take(id)){show();say('You put the '+labels[item].toLowerCase()+' in your bag.')}},true],leave]);
 const tile={magnet:'A2_1',card:'A2_2',key:'A2_3',string:'A1_4'}[item];
 if(tile&&typeof stamp==='function')picture(stamp(tile));
}
const title=k=>s.tied&&k==='magnet'?'Magnet on string':labels[k];
const things={badge:'A dusty badge from the chest.',copy:'“Our first crew.” Three children are ready to fly. The mugs show a star, a stripe, a moon and three dots.',
 get magnet(){return s.tied?'Blue string is tied to the loop on the magnet.':'A small magnet has a loop at the bottom.'},
 string:'A long piece of blue string.',card:'The magnet held the steel clip. The card is plastic.',
 chart:'A star chart. It has a thin edge.',key:'A little steel key. There’s a cup on it.',mustard:'A yellow jar of mustard.',keepsake:'A moon on the front. Two chairs and a cooking pot on the back.'};
function bag(){
 const rows=s.pocket.filter(k=>!s.tied||k!=='string').map(id=>({
   id,w:spec.id,group:id==='mustard'&&s.heardLunch&&!s.shared?'quest':'other'
 }));
 const items=GMQWorld.bagOrder(rows,spec.id).map(row=>row.id);
 say(items.length?'What would you like to look at?':'Your bag is empty.',[...items.map(k=>[title(k),()=>choose(k)]),['Close',idle]]);
}
$('bag').onclick=bag;
function choose(k){
 const other=k==='magnet'?'string':k==='string'?'magnet':null;
 const options=[['Use',()=>{
   say('Tap a person or an object.',[['Cancel',idle]]);selected=k;
 }]];
 if(k==='magnet'&&s.tied)options.push(['Untie',()=>{s.tied=false;show();bag()}]);
 else if(other&&held(other))options.push(['Join with…',()=>{
   say('What would you like to join it to?',[...s.pocket.filter(x=>x!==k).map(x=>[labels[x],()=>{
     if(x!==other)return say('The '+labels[k].toLowerCase()+' and the '+labels[x].toLowerCase()+' won’t stay together. You still have both.',[['Bag',bag]]);
     s.tied=true;show();say('The string is tied to the loop.',[['Use',()=>{say('Where will you try it?',[['Cancel',idle]]);selected='magnet'}],['Bag',bag]]);
   }]),['Cancel',bag]]);
 }]);

 options.push(['Back',bag]);
 say(k==='magnet'&&s.tied?'The knot feels tight.':k==='keepsake'&&s.gift?'Jo’s moon card. It’s yours now.':things[k],options);
}
function give(id,k){
 say(id==='jo'?'Jo looks at the card. “My moon card! I’ve been looking everywhere for it.”':'Share the mustard with Kit?');
 const choice=world.propose(k,id,'give','to');
 if(choice.error)return say(choice.error);
 button(id==='jo'?'Give it back':'Share',()=>{
   if(!choice.commit())return idle();
   if(id==='kit'){
     s.shared=true;
     if(s.unwrapped){show();return say(s.heardLunch?'Kit grins. “You remembered! I’ll save half of my sandwich for you.”':'“How did you know I love mustard? I’ll save half of my sandwich for you.”')}
     s.unwrapped=true;show();
     say('Kit unties the bag. “Thanks for the mustard! Would you like the string? I’m finished with it.”',[
       ['Take',()=>{world.take('parcel');show();say('You put the string in your bag.')}],
       ['Leave',()=>say('Kit leaves the string by the sandwich.')]]);
   }else{
     show();say('“It’s my favourite. Thank you for bringing it back.”',[['Tell me about it',memory],['See you',idle]]);
   }
 },undefined,true);
 button('Not now',idle);
}
function joCard(){
 if(world.at('jo'))return {line:'“I still have my moon card.”',choice:['Tell me about it',memory]};
 if(s.gift)return {line:'“I hope our moon card gets to fly over Voltara with you.”',choice:['What should I look for?',()=>say('“Look for the river. From the sky it looks like a silver ribbon!”')]};
}
function memory(){
 say('“A pilot gave me this on my first flight. May I give it to you for yours?”',[
   ['Yes, please',()=>{
     if(world.retrieve(world.at('jo'))){
       s.gift=true;show();say('Jo puts the card in your hand. “It’s yours. Tell me where you take it.”');
     }
   }],['Keep it, Jo',()=>say('Jo slips the card into her pocket. “I’ll keep it safe.”')]]);
}
function use(k,id){
 selected=null;
 if(!held(k))return idle();
 if(k==='copy'&&id==='bea')return camera();
 if(k==='copy'&&id==='jo')return joPhoto();
 if(k==='mustard'&&['kit','parcel'].includes(id))return give('kit',k);
 if(k==='keepsake'&&id==='jo')return s.gift?say('“It’s yours now, Cadet. You can take it on your first flight.”'):give('jo',k);
 if(k==='keepsake'&&id==='kit')return say('“It’s not mine. Who wears a pot on their head?”');
 if(k==='card'&&id==='drawer'){s.drawer=true;show();return touch('drawer')}
 if(k==='chart'&&id==='console'){
   s.scanned=true;show();return say('The desk reads your chart and gives it back. A star on the map means there’s something left to collect in that room.',[['Map',$('map').onclick]]);
 }
 if(k==='key'&&id==='door'){
   s.unlocked=true;show();return touch('door');
 }
 if(k==='magnet'&&id==='grate'){
   s.up=true;show();return touch('grate');
 }
 if(k==='magnet'&&id==='well'){
   if(s.raised)return touch('well');
   if(!s.tied)return reach(false);
   s.raised=true;show();return reach(true);
 }
 if(k==='string'&&id==='well')return s.raised?touch(id):say('The string reaches the key but slips off.');
 if(k==='card'&&id==='door')return s.unlocked?touch(id):say('There’s a keyhole here. No slot for a card.');
 if(id==='kit'||id==='jo')return say('“No thanks. You keep it.”');
 say('That didn’t work. You still have it.');
}
function reach(success){
 say(success?'Click! The steel key sticks to the magnet.':'The magnet stops here. The key is still below it.',success?[['Look at the key',()=>touch('well')],leave]:[leave]);
 const diagram=document.createElement('div');
 diagram.style.cssText='width:100%;max-width:360px;margin:auto';
 diagram.innerHTML=svg(rect(0,0,300,138,ink)+path('M0 11H126M176 11H300M0 132H300','none',blue,8)+
 (success?path('M146 0V74','none',ice,3):'')+
 (typeof stamp==='function'?
    '<g transform="translate(162 '+(success?104:45)+') rotate(180) scale(.32)">'+stamp('A2_1')+'</g>'+
      stamp('A2_3',145,success?96:101,32,32):
    '<g transform="translate(161 '+(success?106:43)+') rotate(180) scale(.30)">'+magnet+'</g>'+
    circle(146,success?108:121,9,'none',sun,5)+path('M155 '+(success?108:121)+'h41v9m-9 0v-9','none',sun,5)),300,138);
 $('actions').prepend(diagram);
}
function touch(id){
 if(selected)return use(selected,id);
 if(jobs[id]){
   if(id==='cargo')return cargo();
   if(id==='drones')return cannonLock();
   // The remaining activities are room placements only in this study.
   return say(jobs[id][2]+'. The screen is off.',[
     ['Read the instructions',()=>say(jobs[id][3]+'  (Preview only.)',[leave])],leave]);
 }
 switch(id){
 case 'note':return say('Someone wrote, “Count the boxes in the stack.”');
 case 'stack':return say('The boxes are stacked in equal rows.');
 case 'locker':
   if(s.open)return offer(id,'A magnet lies on the shelf. It has a small loop.');
   say('What’s the secret code?');
   {const a=document.createElement('input');a.inputMode='numeric';a.maxLength=2;a.setAttribute('aria-label','Code');$('actions').append(a);
    const check=()=>{if(a.value.trim()!==String((s.stackRows||3)*(s.stackAcross||3)))return say('The locker stays shut.',[['Try again',()=>touch(id)],leave]);
       s.open=true;show();touch(id)};
    a.onkeydown=e=>{if(e.key==='Enter')check()};button('Open',check);button('Leave',idle);return}
 case 'fridge':
   if(!s.cold){s.cold=true;show()}
   if(s.taken.mustard)return say('There’s a bottle of milk on the top shelf and a few apples below.');
   return say('You spot a jar of mustard in the fridge. Would you like to take it?',[
     ['Yes, take it',()=>{if(world.take(id)){show();say('You put the mustard in your bag.')}},true],
     ['No, leave it',()=>say('You leave the mustard in the fridge.')]
   ]);
 case 'mugs':return say('Four mugs sit in a row. Each one has a different mark, so the crew can tell them apart.',[['Look underneath',()=>say('You find two names under the mugs. Jo’s name is under the star, and Bea’s is under the three dots.')],leave]);
 case 'mine':return mugChoice();
 case 'bea':return bea();
 case 'loose':return steps();
 case 'poster':
   if(s.light)return say('The switch is on. The little lamp marked “Arrival Dock” is still glowing.');
   return say('One corner lifts in the breeze.',[['Look behind it',()=>say('There’s a switch behind the poster. A little lamp above it says “Arrival Dock”.',[['Press',()=>{
     s.light=true;show();say(s.moved?'Click! The little lamp lights up. Could it be for the steps at the Arrival Dock?':'Click! The little lamp lights up. What changed at the Arrival Dock?');
   }],leave])],leave]);
 case 'lamp':return say('A warm lamp. Someone drew a tiny ship on the glass.');
 case 'pipe':return say('A coil of hose. It smells like an old garden shed.');
 case 'trail':return say('A trail of small boot prints leads around the corner.',[['Follow the tracks',()=>go(world.here('tunnel_store'))],leave]);
 case 'chest':s.chest=true;show();return offer(id,'A dusty badge lies inside the chest.');
 case 'curtain':
   if(s.curtain)return say('You sit in the pilot’s seat and hold the plate like a steering wheel. From here, you can see Earth.');
   return say('There’s a chair leg under the curtain.',[['Pull the curtain back',()=>{s.curtain=true;show();say('Two chairs face a picture of Earth. The corner of a photo sticks out beside them.')}],leave]);
 case 'cable':return say(s.curtain?'A thick cable curls up beside the chairs.':'A thick cable curls up beside the curtain.');
 case 'print':return oldPhoto();
 case 'photo':
   s.aerial=true;save();
   say('The photo is on its side. Kit wrote “Trees?” on the back.',[['Rotate the photo',()=>{say('From high above, the island looks like a bent finger. What could that green patch be?');picture(art('photo',s))}],leave]);
   return picture('<g transform="rotate(90 50 50)">'+art('photo',s)+'</g>');
 case 'kit':{
   const island=s.aerial?[['Why did you write “Trees”?',()=>say('“That green patch looked like a forest to me. I wish I could see it from the shore.”',[leave])]]:[];
   if(s.shared)return say('“I saved half of my sandwich for you. It tastes much better with mustard!”',[['What are you drawing?',drawing],...island,leave]);
   const sketch=s.snackSeat?'Kit points to the seat you suggested. “I hope my lunch likes flying!”':
     s.unwrapped?'Kit smooths out the drawing on the paper beside the sandwich.':'Kit draws a wing on a little ship on the lunch bag. “I think I forgot something.”';
   return say(sketch,[['What’s for lunch?',lunch],['Can I see your drawing?',drawing],...island,leave]);
 }
 case 'parcel':
   if(s.unwrapped)return s.taken.string?say(s.shared?'Kit has saved the other half of the sandwich for you.':'Kit’s cheese sandwich is still on the paper. You kept the blue string.'):offer(id,'Kit left the blue string beside the sandwich. You could take it with you.');
   return say('A blue string holds Kit’s lunch bag shut. Someone drew a little ship on the paper.',[['What’s inside?',lunch],['Ask about the knot',knot],leave]);
 case 'sample':return fieldReport();
 case 'grate':return s.up?offer(id,'A key card with a steel clip rests on the bars.'):say('Just under the bars, a steel clip holds a plastic card.');
 case 'well':return s.raised?offer(id,'A steel key lies on the edge. A tiny cup is cut into it.'):say('A little key shines at the bottom. Your hand can’t reach it.',[['Look closer',()=>say('It’s a long way down. There’s a tiny cup on the key.')],leave]);
 case 'drawer':return s.drawer?offer(id,'There’s a star chart inside.'):say('A thin slot runs across the drawer.');
 case 'console':return s.scanned?say('The desk has read your chart. A star marks a room with something left to collect.',[['Map',$('map').onclick],leave]):
   say('A star shines above a thin slot. The sign says, “A star on your map marks a room with something left to collect.”');
 case 'door':return s.unlocked?say('The door is open.',[['Go in',()=>go(world.here('launch_club'))],leave]):say('A small cup is carved above the keyhole.');
 case 'radio':
   if(s.boot==='found')return say('“Dock to Launch. Lou picked up that boot. Over!”');
   if(!s.boot){s.boot='heard';save()}
   return say('“Dock to Launch. I found a white boot with a red lace under a seat on the shuttle. Does anyone know who lost it?”');
 case 'tools':return say('A rusty wheel left a mark on the lid of this toolbox. It smells of oil.');
 case 'model':return say('You fire one practice cannon. The little ship spins sideways.');
 case 'cups':return say('Someone filled a silver trophy with pencils. There’s even a pen in there!');
 case 'shore':say('There’s mud on this photo. What can you see between the waves and the hill?',[['Turn it over',()=>say('“My first landing. I packed two hats and no dry socks. — Sal”')],leave]);return picture(art('shore',s));
 case 'frame':say('A girl wears a cooking pot as a helmet and steers with a plate. Can you see the picture on her mug?',[['Turn it over',()=>say('“The Flying Pan. To the Moon and back before lunch.”')],leave]);return picture(art('frame',s));
 case 'lost':say('A moon card lies on the floor.',[['Turn it over',()=>{offer(id,'Someone drew two chairs and a cooking pot on the back.');if(typeof stamp==='function')picture(stamp('C5_1'))}],['Take',()=>{if(world.take(id)){show();say('You put the moon card in your bag.')}}],leave]);return picture(art('lost',s));
 case 'jo':{
   const topic=s.seenPhoto?[['The old photo',joPhoto]]:[];
   const card=joCard();
   if(card)return say(card.line,[card.choice,...topic,leave]);
   return say('“Every pilot remembers their first ship.”',[['What was yours?',()=>say('“The Flying Pan. Two chairs and a pot for a helmet!”')],['Why the star?',()=>say('“I put one on everything. Even my mug.”')],...topic,leave]);
 }
 }
}
function lunch(){s.heardLunch=true;save();say('Kit says, “This is my third cheese sandwich this week. I wish I had some mustard to put on it.”',[['Can I see your drawing?',drawing],leave])}
function knot(){
 say('Kit says, “I tied a knot I can open with one hand. All I have to do is pull this loop.”',[
   ['Can I have the string?',()=>{s.unwrapped=true;show();offer('parcel','Kit pulls the loop and the bag opens. “Sure, you can keep the string.”')}],leave]);
}
function drawing(){
 const snack=path('M38 64L49 52L62 64Z',sun,red,2)+path('M38 69H62','none',red,3);
 say(s.snackSeat?'“Your idea! Now my sandwich has its own seat. I hope it likes flying.”':'Kit shows you the drawing. “I gave my ship two wings and one seat. What else does it need?”',
   s.snackSeat?[leave]:[['A seat for your lunch!',()=>{s.snackSeat=true;save();drawing()}],leave]);
 picture(rect(1,2,98,96,paper)+path('M36 72L8 83L12 61L35 47M64 72L92 83L88 61L65 47M35 78Q26 36 50 10Q74 36 65 78Z','none',blue,3)+circle(50,35,8,'none',blue,3)+(s.snackSeat?snack:''));
}
const crates=[['Food',3],['Air filters',7],['Science kit',5],['Water',6],['Radio',4],['★ Parts',4],['Wheels',2],['★ Cells',4],['Suits',2],['Charts',3],['Extra food',3]];
function cargo(feedback=''){
 if(s.loaded)return say('The lift is clear. You can walk to Power Bay.');
 const on=s.load??=[];
 say(jobs.cargo[3]+'  '+on.length+' of 7 aboard. '+feedback);
 const row=document.createElement('div');row.id='load';row.className='row';$('actions').append(row);
 crates.forEach(([name,n],i)=>{
   const b=button(name+' '+n+' t',()=>{
     if(on.includes(i))on.splice(on.indexOf(i),1);
     else if(on.length<7)on.push(i);else return cargo('Take one off first.');
     save();cargo();
   },row);b.setAttribute('aria-pressed',on.includes(i));
 });
 const input=document.createElement('input');input.placeholder='Tons';input.setAttribute('aria-label','My total in tons');input.inputMode='numeric';input.maxLength=2;
 input.value=s.total||'';input.oninput=()=>{s.total=input.value;save()};$('actions').append(input);
 button('Weigh',()=>{
   if(on.length!==7||![5,7].every(i=>on.includes(i)))return cargo('Check the stars and the number of crates.');
   const total=on.reduce((a,i)=>a+crates[i][1],0);
   if(input.value.trim()!==String(total))return cargo('Add the weights again.');
   if(total!==30)return cargo(total<30?'Too light.':'Too heavy.');
   s.loaded=true;show();cargo();
 });button('Leave',idle);
}
$('reset').onclick=()=>say('Clear this story on this device?',[['Start fresh',()=>{try{localStorage.removeItem(key)}catch{}location.reload()}],['Cancel',idle]]);
show();idle();

function picture(markup){
 if(typeof albumPicture==="function"&&albumPicture(markup))return;
 const panel=document.createElement('div');
 panel.style.cssText='width:100%;display:flex;justify-content:center';
 panel.innerHTML='<div style="width:min(43vw,165px)">'+svg(markup)+'</div>';
 $('actions').prepend(panel);
}
function steps(){
 if(!s.moved)return say('Two scratches lead up to this crate.',[['Push the crate',()=>{s.moved=true;show();steps()}],leave]);
 say(s.light?'Light falls on the steps beside the crate.':'Steps go down through the floor.',[['Go down',()=>go(world.here('dock_tunnel'))],leave]);
}
function mugChoice(){
 if(s.mug){
   if(s.full){
     say('Your '+s.mug.toLowerCase()+' mug is full of water. Tiny drops run down the outside.',[['Drink the water',()=>{
       s.full=false;show();say('You take a long drink and set your empty mug back on the counter.');picture(mug(s.mug));
     }],leave]);
     return picture(mug(s.mug,true));
   }
   say('Bea says, “I kept your '+s.mug.toLowerCase()+' mug right here. Would you like some cold water?”',[['Yes, please',()=>{s.full=true;show();say('Bea fills your mug with cold water and slides it across the counter.');picture(mug(s.mug,true))}],leave]);
   return picture(mug(s.mug));
 }
 say('Bea says, “On my first day, I used Jo’s mug by mistake. Which picture will help you spot your own mug?”',[...['Rocket','Fish','Sun'].map(symbol=>[symbol,()=>{
   s.mug=symbol;show();say('Bea paints a '+symbol.toLowerCase()+' on your mug and sets it beside the other four.');picture(mug(symbol));
 }]),['Not now',idle]]);
}
function bea(){
 const photos=s.seenPhoto?[[s.newPhoto?'Our new photo':'The old photo',camera]]:[];
 say(s.newPhoto?'Bea grins. “I finally got to fly the ship, and you sat right beside me!”':
   s.mug?'Bea waves as you come in. “I can always tell which mug is yours now!”':
   'Bea sets down her towel. “I saved that present with the red bow for you.”',[
   [s.mug?'My mug':'The parcel',mugChoice],['Which mug is yours?',()=>say('“Jo picked the star for her mug. See the three little dots on the last mug? That one’s mine.”')],...photos,leave]);
}
function oldPhoto(){
 s.seenPhoto=true;save();
 const choices=[];
 if(!s.taken.copy && world.here('print'))choices.push(['Take a copy',()=>{
   if(world.take('print')){show();say('The old photo stays here. You have a copy.')}
 }]);
 if(s.newPhoto)choices.push(['New photo',newPhoto]);
 say('Someone wrote “Our first crew” on the back of this photo. The children look like they’re ready to fly.',[...choices,leave]);
 picture(family(false,s));
}
function joPhoto(){
 say('“That’s me wearing the cooking pot! Pip and Nia got to the helmets before I did.”',[
   ['Who took the picture?',()=>say(s.newPhoto?'“Bea did. I’m glad she got to steer in our new photo!”':'“Bea took that photo. She wanted a turn at the wheel, but someone had to hold the camera!”')],leave]);
}
function camera(){
 if(s.newPhoto)return newPhoto();
 say('“We built our first ship out of two chairs. I wanted a turn at the wheel, but I was holding the camera.”',[
   ['Can I take your picture?',()=>{say('“Then you’ll be missing from the photo! Let’s set the timer so we can both get in.”',[
     ['Set the timer',()=>{
       s.newPhoto=true;save();newPhoto(true);
     }],['Maybe later',idle]]);
     if(typeof stamp==='function')picture(stamp('A1_6'));
   }],leave]);
}
function newPhoto(first=false){
 say(first===true?'Bea calls the old crew over. She sets the timer and grabs the plate. You slip into the other seat just as the camera clicks!':'This time Bea is flying the ship, and you’re right beside her.',[['Old photo',oldPhoto],leave]);
 picture(family(true,s));
}

function seeShore(){
 say(s.aerial?'It’s the same bent island! What can you see on the hill from the shore?':'Sal took both photos of the same island. What can you see better from the shore?',[['Back',fieldReport],leave]);
 if(typeof albumIsland==="function")return albumIsland();
 const tree=path('M0 0V12','none','#643e31',3)+circle(0,0,6,'#89c75d');
 const hill=art('shore',s)+at(27,36,1,tree)+at(39,23,1.2,tree)+at(51,34,1,tree);
 picture(at(0,0,.73,hill)+at(53,53,.47,art('photo',s)));
}
function tiltJar(){
 s.tilted=true;save();
 say('Tiny green dots drift across the glass. The lid is shut tight.',[['Back',fieldReport],leave]);
 picture('<g transform="rotate(-20 50 50) scale(.8) translate(12 12)">'+art('sample',s)+'</g>');
}
const salReplies={
 'I see green dots.':'I’ll draw those dots for Earth. I wonder what they are. Could they be alive?',
 'Are there trees?':'Yes! I sat under one to dry my socks. Look up the hill in my photo.',
 'Can we test another spot?':'Good idea! I’ll mark the far shore on my map for my next visit.'
};
function askSal(){
 const reply=salReplies[s.report]||'I brought that jar back from the island. I’m checking the map now.';
 say('Sal calls from Navigation Bay. “'+reply+'”',[
   ['Is the water safe?',()=>say('“I don’t know yet. I tested only one spot by the shore. The water might be different on the other side.”',[['Back',fieldReport],leave])],
   ['See the shore',seeShore],['Tilt the jar',tiltJar],['Back',fieldReport],leave]);
}
function fieldReport(){
 if(!s.kisSalVisit){s.kisSalVisit=true;save()}
 const call=s.kisQuestion==='hill'?'Sal calls from Navigation Bay. “You asked about the hill. What can you see on it from the shore?”':
   s.kisQuestion==='water'?'Sal calls from Navigation Bay. “You asked about the water. I brought some back in this jar. What happens when you tilt it?”':
   'Sal left this jar and two photos of an island.';
 const choices=Object.keys(salReplies).filter(line=>s.tilted||line!=='I see green dots.');
 say(s.report?'Your note to Sal says “'+s.report+'”':call,[
   ['Tilt the jar',tiltJar],['See the shore',seeShore],['Ask Sal',askSal],
   [s.report?'Change my note':'Leave a note',()=>{
     say('Which note will you send to Sal?',[...choices.map(line=>[line,()=>{
       s.report=line;save();askSal();
     }]),leave]);
   }],leave]);
}
