// A guest-only favour. One durable number per pilot. The lock never checks
// where a player has been, or whether they have already spoken to Pip.
const pipReason='For returning Pip’s key card.';
const passDialog=window.document.createElement('dialog');
passDialog.id='moonView';
passDialog.setAttribute('aria-labelledby','moonTitle');
window.document.body.append(passDialog);
function installPip(plan){
 if(!/^[1-9]\d\d$/.test(s.pipNumber)){
   s.pipNumber=String(100+Math.floor(Math.random()*900));
   save();
 }
 const {ks_dock:dock,ks_mess:mess,ks_launch:launch}=plan.rooms;
 dock.spots.find(p=>p.id==='locker').words=['moon locker','pip’s locker',"pip's locker"];
 // Pin it to the front panel below the mugs, out of the path to the booth.
 mess.spots.find(p=>p.id==='mugs').box[3]=356;
 mess.spots.push({id:'note',name:'folded note',words:['paper','note','moon note','letter'],
    box:[1005,357,1203,472],stand:[1030,571],face:'back',text:'A folded note.'});
 // An easel clear of the landing, desk and Southern doorway.
 launch.spots.push({id:'pipphoto',name:'framed photo',words:['picture','photo','ship photo','photograph','frame'],
   box:[463,630,797,880],stand:[926,798],face:'left',text:'A picture on a stand.'});
 launch.blocks.push([[494,801],[774,801],[774,884],[494,884]]);
 launch.furniture.push([494,801,774,884]);
}
function pipHasCard(){
 return s.handed.some(p=>p.thing==='pippass'&&p.at==='pip');
}
function pipReminder(){
 if(!s.pipHelping||pipHasCard())return '';
 return held('pippass')?'You have Pip’s key card. He’s in Engine Bay.':
   'Pip needs his key card to open the tool cupboard.';
}
function pausePipErrand(){
 if(!s.pipHelping)return;
 s.pipHelping=false;
 save();
 drawStatus();
}
// Reuse the inventory of things this cadet actually inspected. Passing
// through a room does not mean they noticed a photo or read a piece of paper.
function visitPipLocker(answers){
 if(pipHasCard())return visitPip(answers);
 const asked=!!s.pipAsked;
 const note=s.examined?.mess?.includes('folded note');
 const photo=s.examined?.launch?.includes('framed photo');
 s.metPip=true;
 s.pipAsked=true;
 s.pipHelping=true;
 save();
 drawStatus();
 const training=['Engine training',()=>{pausePipErrand();visitPip(answers)}];
 if(held('pippass')){
   const line=asked?'That’s my key card!':'You found my key card before I even asked!';
   return pipLine(line+' Can I have it back? I need to open the tool cupboard.',[
     ['Give Pip the key card',givePipPass],training
   ]);
 }
 const why=['Why do you need it?',()=>pipLine('It opens my tool cupboard. I need my tools, but I can’t leave the engines.',[training])];
 if(s.open)return pipLine('You’ve already opened my moon locker! My key card is still on the shelf at the Arrival Dock. Can you bring it to me?',[why,training]);
 if(note){
   const hello=photo?'You found my note and the photo!':'Hey, you found my note!';
   const which=photo?'The number on that ship':'The number I wrote about';
   return pipLine(hello+' '+which+' opens my moon locker at the Arrival Dock. Can you get my key card from it?',[why,training]);
 }
 const request=photo?'You found my old photo! I need my key card for the tool cupboard. Can you get it from the moon locker at the Arrival Dock?':
   'I have to watch the engines. My key card for the tool cupboard is in the moon locker at the Arrival Dock. Can you get it for me?';
 const ask=()=>pipLine(request,[
   ['What’s the code?',()=>pipLine('I always forget! I wrote myself a reminder at lunch. I left it in the Dining Hall.',[
      ['Which locker?',ask],training
   ])],training
 ]);
 ask();
}
function givePipPass(){
 if(!kisTab.current()||mouth()!=='engine'||!held('pippass')||pipHasCard())return;
 const offer=world.propose('pippass','pip','give','to');
 if(offer.error||!offer.commit())return tSay('The key card is still in your bag.');
 s.pipHelping=false;
 save();
 refresh();
 const gift=s.taken.magnet?'You can keep the magnet, Cadet.':'You can keep the magnet in my locker, Cadet.';
 const thanks=s.pipAsked?'You found it!':'You found my key card before I even asked!';
 tSay('Pip says, “'+thanks+' Now I can get my tools. '+gift+' And here’s a battle card for helping me!”');
 awardOnce(pipReason);
}
function takeFromShelf(pass,mag){
 if(!kisTab.current()||!s.open||mouth()!=='dock')return;
 const gotPass=pass&&world.take('pass_shelf'), gotMag=mag&&world.take('locker');
 if(!gotPass&&!gotMag)return;
 if(gotPass)s.pipHelping=true;
 save();
 refresh();
 drawStatus();
 const what=gotPass?(gotMag?'Pip’s key card and the magnet':'Pip’s key card'):'the magnet';
 tSay('You put '+what+' in your bag.');
}
function lockerChoices(){
 const look=text=>tryObject({id:'locker'},'',text);
 if(!s.open)return ['A yellow moon marks the locker door.',{
   'Look closer':()=>look('Someone scratched “Pip” above the keypad.'),
   'Enter passcode':keypad,
   Knock:()=>look('Tap, tap! No one knocks back.'),
   Push:()=>look('The door rattles. The lock holds tight.')
 }];
 const pass=!s.taken.pippass,mag=!s.taken.magnet;
 const choices={};
 if(pass&&mag)choices['Take both']=()=>takeFromShelf(true,true);
 if(pass)choices['Take Pip’s key card']=()=>takeFromShelf(true,false);
 if(mag)choices['Take magnet']=()=>takeFromShelf(false,true);
 const line=pass?(mag?'Pip’s key card and a magnet are on the shelf.':'Pip’s key card is on the shelf.'):
   mag?'A magnet lies on the shelf. It has a small loop.':'The locker is empty.';
 return [line,choices];
}
function reminderChoices(){
 return ['A folded note with a yellow moon is pinned below the mugs.',{
   Read:()=>tSay('Hi Pip!\nForgotten the code again? Look at the photo of the first ship I fixed.\nFrom Pip!\nP.S. We need to stop forgetting things.',[
     ['Turn over',turnNote],['Leave',()=>{}]
   ]),
   'Turn over':turnNote,
   Take:()=>tSay('The paper is pinned down. You can read it here.')
 }];
}
function turnNote(){
 tSay('On the back Pip drew a tiny camera. Under it he wrote “Launch Bay”.',[
   ['Read the front',reminderChoices()[1].Read],['Leave',()=>{}]
 ]);
}
function portraitChoices(){
 return ['An old photo of Pip with a ship. There’s writing on the frame.',{
   'Look closer':openPortrait,
   'Read':openPortrait,
   'Turn over':()=>tSay('On the back Pip wrote, “I got it flying again!”')
 }];
}
function showMoon(title,inside){
 passDialog.innerHTML='<h2 id="moonTitle" tabindex="-1" autofocus>'+title+'</h2>'+inside;
 passDialog.onkeydown=null;
 passDialog.querySelector('.moonLeave').onclick=()=>passDialog.close();
 passDialog.showModal();
 passDialog.scrollTop=0;
}
function openPortrait(){
 showMoon('Launch Bay photo','<svg role="img" aria-label="Pip beside ship number '+s.pipNumber+'" viewBox="0 0 350 200">'+
   firstShip()+'</svg><p>“The first ship I fixed!”</p><button class="moonLeave">Leave</button>');
}
function keypad(){
 if(s.open||mouth()!=='dock')return;
 const keys=['1','2','3','4','5','6','7','8','9','Clear','0','⌫'];
 showMoon('Enter passcode','<output aria-label="Passcode"></output><p role="status"></p>'+
  '<div class="moonKeys">'+keys.map(k=>'<button'+(k==='⌫'?' aria-label="Delete digit"':'')+'>'+k+'</button>').join('')+
  '</div><div class="moonRow"><button class="moonLeave">Leave</button><button class="unlock">Unlock</button></div>');
 const output=passDialog.querySelector('output'), status=passDialog.querySelector('[role=status]');
 let digits='',retry=false;
 const show=(message='Use three digits.')=>{
   output.textContent=digits.padEnd(3,'–').split('').join(' ');
   status.textContent=message;
   status.classList.toggle('wrong',retry);
 };
 const press=key=>{
   if(!passDialog.open||!kisTab.current())return;
   if(key==='Unlock'){
     if(digits.length!==3)return show('Enter all three digits.');
     if(digits!==s.pipNumber){
       retry=true;
       return show('Still locked. Try another code.');
     }
     if(s.open||mouth()!=='dock')return;
     passDialog.close();
     s.open=true;
     save();
     recordFind('locker');
     refresh();
     tryObject({id:'locker'},'','Click! The door opens. '+lockerChoices()[0]);
     return;
   }
   if(key==='Clear')digits='';
   else if(key==='⌫')digits=digits.slice(0,-1);
   else if(retry)digits=key;
   else if(digits.length<3)digits+=key;
   retry=false;
   show();
 };
 passDialog.querySelectorAll('.moonKeys button,.unlock').forEach(b=>b.onclick=()=>press(b.textContent));
 passDialog.onkeydown=e=>{
   const key=({Backspace:'⌫',Delete:'Clear',Enter:'Unlock'})[e.key]||e.key;
   if(key==='Unlock'&&e.target.tagName==='BUTTON'&&!/^\d$/.test(e.target.textContent))return;
   if(keys.includes(key)||key==='Unlock'){e.preventDefault();e.stopPropagation();press(key)}
 };
 show();
}

// The printed picture and its close-up share a single drawing.
function firstShip(){
 return '<rect x="2" y="2" width="346" height="196" rx="10" fill="#ffdb8b" stroke="#552d1a" stroke-width="4"/>'+
   '<rect x="10" y="10" width="330" height="180" rx="5" fill="#122746"/>'+
   '<path d="M10 115Q140 28 340 96V190H10" fill="#527aa2"/>'+
   '<path d="M10 128Q210 72 340 102V190H10" fill="#29486e"/>'+
   many(22,i=>circle(16+(i*107+i*i*11)%316,16+(i*27+i*i*3)%43,i%3===0?1.6:.9,'#fff4ca','none'))+
   '<path d="M10 151H340V190H10Z" fill="#738fa3"/><path d="M10 157H340M87 151L48 190M192 151V190M293 151L332 190" stroke="#425469" stroke-width="3"/>'+
   '<ellipse cx="213" cy="164" rx="118" ry="9" fill="#1a2942" opacity=".61"/>'+
   '<ellipse cx="64" cy="173" rx="40" ry="8" fill="#182a47" opacity=".62"/>'+
   '<image x="80" y="36" width="254" height="123" href="'+roomArt.dockShip+'"/>'+
   '<image x="20" y="38" width="90" height="138" preserveAspectRatio="xMidYMax meet" href="'+roomArt.A5_2+'"/>'+
   '<g transform="rotate(4 205 109)"><rect x="166" y="85" width="82" height="40" rx="5" fill="#fff7d3" stroke="#584532" stroke-width="2"/>'+
   '<text x="207" y="116" text-anchor="middle" fill="#112847" font-family="system-ui" font-weight="900" font-size="32">'+s.pipNumber+'</text></g>';
}
function drawPipProps(id,place){
 if(id==='mess'){
   const paper='<g transform="rotate(-6 50 50)">'+
    '<path d="M7 15H91V96H7Z" fill="#462c1d" opacity=".6"/>'+
    '<path d="M4 11H94V68L81 92H4Z" fill="#fff5d0" stroke="#7e4b30" stroke-width="2"/>'+
    '<path d="M81 92V67H94" fill="#dfb978" stroke="#7e4b30" stroke-width="2"/>'+
    '<path d="M14 35H49M14 51H45M14 66H47" stroke="#856048" stroke-width="5"/>'+
    '<ellipse cx="68" cy="45" rx="17" ry="25" fill="#193f61"/>'+
    '<path d="M69 25A12 20 0 1 0 81 53A14 19 0 0 1 69 25" fill="#ffd055"/>'+
    '<ellipse cx="48" cy="12" rx="6" ry="9" fill="#ef5b4a" stroke="#733425" stroke-width="2"/></g>';
   place('note',1018,350,166,119,465,paper);
 }
 if(id==='launch'){
   const feet='<ellipse cx="50" cy="96" rx="55" ry="6" fill="#112543" opacity=".48"/>'+
     '<path d="M18 96L32 62H67L82 96M21 89H79" stroke="#341d19" stroke-width="6" fill="none"/>'+
     '<path d="M18 96L32 62H67L82 96M21 89H79" stroke="#d28240" stroke-width="3" fill="none"/>';
   place('pipphoto',470,638,320,240,878,feet+'<svg width="100" height="80" viewBox="0 0 350 200">'+firstShip()+'</svg>');
 }
}
function passArt(){
 return '<rect x="3" y="16" width="94" height="68" rx="10" fill="#ffdd86" stroke="#362950" stroke-width="5"/>'+
   '<path d="M4 35H96" stroke="#ac5e37" stroke-width="10"/>'+
   '<path d="M12 70L27 55M24 48L23 57L31 60L38 54" fill="none" stroke="#123351" stroke-width="6"/>'+
   '<text x="65" y="69" font-family="system-ui" font-size="25" font-weight="900" text-anchor="middle" fill="#122940">PIP</text>';
}
function cupboardArt(){
 const shell=rect(5,4,90,93,'#68313a',5,ink,4)+rect(9,10,82,80,'#18394d',4,ink,3);
 if(pipHasCard())return shell+rect(8,10,10,81,'#eb6647')+rect(82,10,10,81,'#eb6647')+
   stamp('C5_3',25,20,25,44,244/191)+rect(55,24,13,38,'#f7b43c',2)+
   rect(51,15,24,14,'#adb8ce',2)+rect(16,64,68,4,'#acbecf')+circle(67,78,6,'#86f8d0');
 return shell+rect(10,10,40,80,'#df664c',3,ink,2)+rect(50,10,40,80,'#c95240',3,ink,2)+
   rect(34,36,32,26,'#16334c',3,ink,2)+rect(39,42,22,6,'#ffc465',1)+circle(50,55,3,'#f35b38');
}
