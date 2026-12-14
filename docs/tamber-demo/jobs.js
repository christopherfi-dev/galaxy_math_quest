
function result(msg){$('reply').textContent=msg}
function desk(title,n,inside,info){
 panel(title,nameOf(s.room),'wide');
 const set=add(inside,'closeup job'+n,'div');set.style.backgroundImage='url('+art('tu'+n)+')';
 const p=add(info,'reply');p.id='reply';p.setAttribute('aria-live','polite');
 return set
}
function asked(unit,max,action,fn){
 let f=add('<label>'+unit+' <input required min="1" max="'+max+'" type="number" inputmode="numeric"></label><button class="gold">'+action+'</button>','row','form');
 f.onsubmit=e=>{e.preventDefault();if(!busy){const n=+f.elements[0].value;if(Number.isInteger(n)&&n>=1&&n<=max){f.elements[0].blur();fn(n)}}}
}
function logTry(job,attempt,status){
 s.tries.push({job,attempt,status,afterHelp:!!s.trained[job]});save()
}
function miss(job,attempt,msg,redraw){
 s.miss[job]++;logTry(job,attempt,'miss');tone(141,.25);
 if(s.miss[job]>=2)return helpJob(job,msg);
 redraw(msg)
}
const helpButton=job=>s.miss[job]>0&&['Show me',()=>helpJob(job)];
function done(job,msg,go){
 chime();save();refresh();result(msg);
 for(let e of [...card.children].slice(3))e.remove();
 row(['Back to '+nameOf(s.room),()=>{dismiss();tell(msg)}],go&&[go[0],()=>{dismiss();go[1]()},'gold']);
 tell(msg)
}
function helpJob(job,pre='',step=0){
 panel('Try a smaller one','Keeper’s workshop');
 if(pre)add(pre,'reply');
 let q,options,correct,finish=false,ex;
 if(job==='water'){
 ex='<div class="model"><i>¼</i><i>¼</i><i>¼</i></div>';
 q=step?'You put in a quarter. What single piece fills the space left?':'This clay spout has three equal spaces. Four of these spaces make a metre. How long is one space?';
 options=['¼ m','½ m','¾ m'];correct=step?1:0;finish=step;
 if(step)ex=ex.replace('<i>','<i class="filled">')
 }else if(job==='bridge'){
 const n=s.trained.bridge?10:6;
 ex='<div class="sample">One arm · '+Array.from({length:n/2},(_,i)=>(i+1)*4).join(' · ')+'<br>Other arm · '+n+' · '+(step?2*n:'?')+'</div>';
 q=step?'Which minute is the first stop on both lists?':'The second arm comes home every '+n+' minutes. After minute '+n+', when does it come home next?';
 options=step?[n,2*n,4]:[n+2,n*2+2,n*2];correct=step?1:2;finish=step
 }else if(job==='shutter'){
 ex='<div class="sample">High &nbsp; [ • • ] &nbsp; [ • • ]<br>Flat &nbsp; [ • ] &nbsp; [ • ] &nbsp; [ • ]</div>';
 q=step?'Now count the flat stones. How many beats?':'Each dot takes one beat. How many beats for the high steps?';
 options=[2,3,4];correct=step?1:2;finish=step
 }else{
 const up=here('tc11');ex='<div class="sample">'+(up?'Jar · 3 shares &nbsp; ↔ &nbsp; '+(step?'2 + ?':'? + 1'):'Jar · 7 shares &nbsp; ↔ &nbsp; 4 + '+(step?'2 + ?':'? + 1'))+'</div>';
 q=up?'A jar goes in the bag. Leave the same weight behind. Which stone goes in the gap?':'Both pans must weigh the same. Which stone fits the gap?';options=[1,2,4];correct=step?0:1;finish=step
 }
 add(ex,'','div');add(q);let status;
 row(...options.map((o,i)=>[String(o),()=>{
 if(i!==correct){tone(180);status.textContent='Look again at the marks and try another.';return}
 tone(660);if(!finish)return helpJob(job,'',1);
 s.miss[job]=0;s.trained[job]=(s.trained[job]||0)+1;
 if(job==='bridge')s.pair=Math.min(2,s.pair+1);
 if(job==='water')s.laid=[];
 save();({water,bridge,shutter,lift})[job]()
 }]));
 status=add('Then try the real one yourself.','desc')
}
function water(msg=''){
 if(s.water)return tell('The channel holds. The wheel at Bridge Landing is turning.');
 if(!has('pieces'))return tell(s.left.pieces?'You left the channel pieces in '+nameOf(s.left.pieces.room)+'.':'Water spills through the gap. A carving shows spare channel pieces on a sledge. Where are the sledges kept?',!s.left.pieces?[['Back to Lantern Wall',()=>travel('tc02')]]:[]);
 const set=desk('The broken channel',1,'<div class="rule"><span>0</span><span>1 m</span></div><div class="laid"></div>',msg||'Mend the gap so water can flow. The ruler marks equal parts of a metre. Tap a stone below to place it. Tap again to lift it out.');
 const line=set.querySelector('.laid');
 function swap(i){s.laid=s.laid.includes(i)?s.laid.filter(t=>t!==i):[...s.laid,i];save();water()}
 for(let i of s.laid){let b=btn('<img src="'+art('tp4_ch'+i)+'" alt="'+unitNames[i]+'">',()=>swap(i));b.style.width=(20*i)+'%';b.title='Remove '+unitNames[i];b.setAttribute('aria-label',b.title);line.append(b)}
 const tray=row(...[1,2,3].map(i=>['<img style="width:'+i*25+'px" src="'+art('tp4_ch'+i)+'" alt="">'+unitNames[i],()=>swap(i),s.laid.includes(i)?'active':'']));
 tray.classList.add('tray');
 [...tray.children].forEach((b,i)=>{b.draggable=true;b.ondragstart=e=>e.dataTransfer.setData('text/plain',i+1)});
 set.ondragover=e=>e.preventDefault();set.ondrop=e=>{e.preventDefault();let i=+e.dataTransfer.getData('text/plain');if(!busy&&[1,2,3].includes(i)&&!s.laid.includes(i))swap(i)};
 row(['Clear',()=>{s.laid=[];save();water()}],helpButton('water'),['Let water run',()=>{
 if(!s.laid.length)return result('Set down a piece first.');
 const test=fit(s.laid);set.style.setProperty("--end",(38+sum(s.laid)*4.8)+"%");set.classList.add(test);busy=true;
 setTimeout(()=>{busy=false;
 if(test!=='fit')return miss('water',[...s.laid],test==='short'?'Water spills onto the floor. It doesn’t reach the far end.':'The last stone hits the far wall. The ends cannot lie flat.',water);
 logTry('water',[...s.laid],'fit');s.water=true;s.spare=[1,2,3].find(i=>!s.laid.includes(i));s.bag.push('spare');s.found.spare=true;consume('pieces');note('I mended the channel with '+s.laid.map(i=>unitNames[i]).join(' and ')+'.');
 done('water','Water runs across the join. A wheel begins to turn in the next room.',['Follow the water',()=>travel('tc06')])
 },950)
 },'gold'])
}
function dial(a,b){
 let svg='<svg class="dial" viewBox="-175 -165 350 330"><circle r="136" fill="#182539da" stroke="#bca68b" stroke-width="5"/><circle r="90" stroke="#ab987e" stroke-width="3" fill="#0d1a2bc9"/>';
 for(let [n,d,col,off] of [[a,120,'#ffd57c',0],[b,77,'#8de4fb',180]]){
 for(let i=0;i<n;i++)svg+='<circle r="6" cy="'+d+'" fill="'+col+'" transform="rotate('+(i*360/n+off)+')"/>';
 svg+='<path d="M-11 '+(d+27)+'h22l-11 -14z" fill="'+col+'" transform="rotate('+off+')"/>'
 }
 for(let [id,d,col] of [['near',115,'#ffc462'],['far',-70,'#74ddff']])svg+='<g id="'+id+'"><path d="M0 0V'+d+'" stroke="#44322b" stroke-width="26" stroke-linecap="round"/><path d="M0 0V'+d+'" stroke="'+col+'" stroke-width="18" stroke-linecap="round"/></g>';
 return svg+'<circle r="14" stroke="#d8ae76" stroke-width="5" fill="#3a3340"/></svg><div class="keypair"><b>Gold · '+a+' min</b><b>Blue · '+b+' min</b></div><div id="clock">0 min</div>'
}
function bridge(msg=''){
 if(s.locked)return tell('The gate is open.',[['Cross',()=>travel('tc07'),'gold']]);
 if(!s.water)return tell('The wheel is dry. The water should come from the pool.',[['Follow channel',()=>travel('tc03')]]);
 let [a,b]=TMPAIRS[s.pair];desk('The turning bridge',2,dial(a,b),msg||'Set the peg to stop the bridge. Each arm moves one mark a minute. Gold takes '+a+' minutes to turn once. Blue takes '+b+'. Enter the first minute both reach their arrows again.');
 asked('Minute',60,'Pull lever',n=>{
 busy=true;let start=performance.now(),duration=clamp(n*145,1000,4600),prev=-1;
 function frame(t){
 let k=Math.min(1,(t-start)/duration)*n;
 if(Math.floor(k)!==prev){prev=Math.floor(k);tone(310,.05);$('clock').textContent=prev+' min'}
 $('near').setAttribute('transform','rotate('+k*360/a+')');$('far').setAttribute('transform','rotate('+(180-180-k*360/b)+')');
 if(k<n)return requestAnimationFrame(frame);
 busy=false;
 const judge=tmBridgeJudge(a,b,n);
 if(judge==='first_match'){logTry('bridge',[a,b,n],judge);done('bridge','Both ends meet their ledges. The peg is holding them there.',['Lock bridge',()=>{s.locked=true;note('The bridge arms first met at minute '+n+'.');refresh();save();tell('The gate slides open.',[['Cross bridge',()=>travel('tc07'),'gold']])}]);return}
 const feedback=judge==='later_match'?'Both arms are home. They met earlier, too. Find their first meeting.':(n%a===0?'Gold reaches its mark. Blue is still turning.':n%b===0?'Blue reaches its mark. Gold is still turning.':'Neither arm reaches its mark. The gate stays shut.');
 if(judge==='later_match')logTry('bridge',[a,b,n],judge);
 else {s.miss.bridge++;logTry('bridge',[a,b,n],'miss')}
 result(feedback);for(let e of [...card.children].slice(3))e.remove();
 if(s.miss.bridge>=2)return helpJob('bridge',feedback);
 row(['Lift peg',()=>bridge(),'gold'],helpButton('bridge'))
 }requestAnimationFrame(frame)
 });
 row(helpButton('bridge'))
}
function shutter(msg='',which=''){
 if(s.shutter)return tell('The shutter is open.',[['Enter Cold Store',()=>travel('tc09')]]);
 const set=desk('The falling shutter',3,'<div class="lamps">'+('<i></i>'.repeat(5))+'</div><div class="gate"></div>',msg||'Each dot takes one beat. The door shuts on beat five. Tap High or Flat to choose a path.');
 for(const k of ['high','flat']){
 const b=btn('<span>'+(k==='high'?'High':'Flat')+'</span>'+('<i>'+('●'.repeat(TMSH[k][1]))+'</i>').repeat(TMSH[k][0]),()=>shutter('',k),'track '+k+(which===k?' picked':''));
 set.append(b)
 }
 function run(n){
 const test=which?runRoute(which,n):'watch',count=which?TMSH[which][0]*TMSH[which][1]:5,wrong=['short','past'].includes(test);
 const walker=document.createElement('img');walker.src=art('front');walker.className='walker '+which;
 if(which)set.append(walker);let beat=0;busy=true;
 const gate=set.querySelector('.gate');if(!wrong)gate.style.height='0%';
 const ticker=setInterval(()=>{
 beat++;tone(beat===5?165:370,.13);if(!wrong){set.querySelectorAll('.lamps i')[beat-1].className='off';if(beat===5)gate.style.height='54%'}
 walker.style.left=(17+Math.min(1,beat/count)*65)+'%';
 if(beat<Math.min(n,wrong?count:5))return;
 clearInterval(ticker);
 setTimeout(()=>{busy=false;
 if(wrong)return miss('shutter',[which,n],test==='short'?'You count out those beats. You’re still short of the door.':'You reach the door before you finish counting.',t=>shutter(t,which));
 if(!which)return shutter('The shutter fell when the last light went out.');
 logTry('shutter',[which,n],test);
 if(test==='late')return shutter('You counted correctly. The shutter came down before you got there. Try another route.');
 s.shutter=true;note('I reached the shutter before the last light went out.');done('shutter','You slip through and lift the catch. The shutter stays up.',['Enter Cold Store',()=>travel('tc09')])
 },440)
 },410)
 }
 if(which){add('How many beats will the '+(which==='flat'?'flat slabs':'high steps')+' take?');asked('Beats',30,'Pull lever',run)}
 row(['Watch shutter',()=>shutterWatch()],helpButton('shutter'));
 function shutterWatch(){which='';run(5)}
}


function balance(pan=[]){
 const weight=sum(pan.map(i=>TMSTONE[i])),available=TMSTONE.map((_,i)=>i).filter(i=>['rack','bag'].includes(s.stones[i]));
 let tilt=clamp((weight-20)*1.25,-14,14),set=desk('The share balance',4,'<div class="scale" style="transform:rotate('+tilt+'deg)"><img src="'+art('tp5_bal_level')+'"><img src="'+art('front')+'" class="me"><span>'+pan.map(i=>TMSTONE[i]).join(' + ')+'</span></div>',weight===20?'The pans are level. These stones together weigh exactly as much as you.':weight>20?'The stones sink below you. Tap a weight again to take it off.':'Find your weight. Tap stones to put them on the right pan until it balances. Tap again to take one off.');
 if(!tilt){s.measured=pan.map(i=>TMSTONE[i]);note('My weight in shares · '+s.measured.join(' + '));save();tone(550)}
 row(...available.map(i=>[String(TMSTONE[i]),()=>balance(pan.includes(i)?pan.filter(j=>j!==i):[...pan,i]),pan.includes(i)?'active':'stone']));
 row(s.stones.includes('rack')&&['Take the weights',()=>{dismiss();inspect('weight_stones','take')},'gold'],['Step off',dismiss])
}
function lift(msg='',selected=-1){
 if(s.door)return tell('The lift is still. The door to the Service Passage is open.');
 if(s.stones.includes('rack'))return tell('The lift needs stone weights. They hang beside the balance in the Cold Store.',[['Go to Cold Store',()=>travel('tc09'),'gold']]);
 const bottom=here('tc11'),ready=bottom||s.raised,aside=bottom?'shelf':'floor';
 const goal=ready?'When both sides weigh the same, you can ride '+(bottom?'up.':'down.'):'Make the bin heavier than the empty platform to bring it up. Then balance both sides to ride.';
 const carrying=has('plug'),picked=selected>=0,from=s.stones[selected];
 const weight=s.measured?s.measured.join(' + '):'?';
 const leftNote=ready?(bottom?'Out of reach':'Out of reach · bring it back to change it'):'Load with stones';
 const rightNote='Platform 12 + you ('+weight+')'+(carrying?' + plug 4':'')+' + bag stones';
 const instructions=picked?'Where should this stone go? Tap a gold button.':ready?'Tap a stone to move it between your bag and the shelf.':'Tap a numbered stone. Then choose where it goes.';
 panel('The keepers’ lift',bottom?'Deep Store · Ride up':ready?'Lift Well · Ride down':'Lift Well · Raise the platform','wide hoist');
 add(goal,'goal');
 const board=add('','liftboard','div');
 const locations={bin:'bin',bag:'bag',[aside]:'shelf'};
 function move(zone){
  if(!picked||from===zone||ready&&(zone==='bin'||from==='bin'))return;
  s.stones[selected]=zone;save();tools();tone(250,.12);lift()
 }
 for(const zone of ['bin','bag',aside]){
  const fixed=ready&&zone==='bin',canMove=picked&&!fixed&&from!==zone;
  const area=document.createElement('section');area.className='load '+zone+(canMove?' target':'');board.append(area);
  const side=zone===aside,bin=zone==='bin';
  const label=bin?'Bin':'Your platform';
  const title=side?'Storage shelf':label;
  const note=side?'Stays here. Adds no weight to either side.':bin?leftNote:rightNote;
  const visual=side?'':bin?'<img src="'+art('tp5_bin')+'" alt="">':'<img src="'+art('tp5_platform')+'" alt=""><img class="passenger" src="'+art('front')+'" alt="">';
  area.innerHTML=(side?'':'<div class="machine">'+visual+'</div>')+'<div class="loadtext"><strong>'+title+'</strong><div>'+note+'</div></div>';
  const pile=document.createElement('div');pile.className='pile';area.append(pile);
  if(zone==='bag')pile.insertAdjacentHTML('beforeend','<span class="baglabel">'+icon('bag')+' Bag</span>');
  if(zone==='bag'&&carrying)pile.insertAdjacentHTML('beforeend','<span class="pluglabel"><img src="'+art('tp5_insert_warm')+'" alt="">4</span>');
  for(let i=0;i<TMSTONE.length;i++)if(s.stones[i]===zone){
   const n=btn(String(TMSTONE[i]),()=>lift('',selected===i?-1:i),'stone'+(i===selected?' active':''));
   n.disabled=fixed;n.setAttribute('aria-label',locations[zone]+' · '+TMSTONE[i]+(TMSTONE[i]===1?' share':' shares'));n.setAttribute('aria-pressed',String(i===selected));pile.append(n)
  }
  if(!s.stones.includes(zone)&&!canMove&&!(zone==='bag'&&carrying))pile.insertAdjacentHTML('beforeend','<span class="empty">Empty</span>');
  if(canMove){
   const dest=btn(({bin:'Put in bin',bag:'Put in bag',[aside]:'Leave here'})[zone],()=>move(zone),'gold dest');
   area.append(dest);area.onclick=e=>{if(!e.target.closest('button'))move(zone)}
  }
 }
 const status=add(msg||instructions,'reply'+(msg?' consequence':''));status.id='reply';status.setAttribute('aria-live','polite');
 function ride(){
  const diff=lean(s);
  if(diff){
   let text=diff<0?'Your platform is heavier. The brake holds.':'The bin is heavier. The brake holds.';
   if(!bottom&&diff<0&&loadAt(s,'bin')<32+(carrying?4:0))text+=' Even with no stones in your bag, your side is too heavy. Bring the bin back to change its load.';
   else if(bottom&&!carrying&&diff>0)text+=' What did you come down here to collect?';
   else if(bottom&&carrying&&diff<0&&!canSwap(s))text+=' You can put the plug back and ride up with the stones you brought down.';
   else text+=' What could you move?';
   return miss('lift',[...s.stones],text,lift)
  }
  logTry('lift',[...s.stones],bottom?'up':'down');s.raised=bottom;
  dismiss();enter(bottom?'tc10':'tc11');chime();
  if(bottom)tell(has('plug')?'The lift rises. You step off with the warm plug.':'You’re back at the top. Bring the bin back to change its load.')
 }
 if(picked){row(['Cancel move',()=>lift()]);return}
 row(!ready&&['Raise platform',()=>{
  if(loadAt(s,'bin')<=12)return result('The platform stays down. The bin must weigh more than the empty platform. Tap a bag stone to move it.');
  s.raised=true;save();tone(240,.5);lift('The platform rises. You step on with your bag. Can you ride down?')
 },'gold'],ready&&[bottom?'Ride up':'Ride down',ride,'gold'],!bottom&&ready&&['Bring bin back',()=>{s.raised=false;save();lift('The bin is back. Tap a stone to change the load.')}],bottom&&[carrying?'Put plug back':'Take plug',()=>{if(carrying)drop('plug');else take('plug');lift()}],!s.measured&&!bottom&&['Weigh yourself',()=>{dismiss();travel('tc09')}],helpButton('lift'))
}
function melt(){
 if(s.door)return tell('The ice is gone.',[['Enter passage',()=>travel('tc12'),'gold']]);
 if(!has('plug'))return tell('A round socket sits beside the ice. The carving shows a warm plug in the Deep Store.',[['Go to Lift Well',()=>travel('tc10')]]);
 s.door=true;consume('plug');refresh();chime();note('The warm plug melted the ice.');tell('The plug slots into place. Ice falls away in sheets. A passage opens behind the jars.',[['Step through',()=>travel('tc12'),'gold']])
}

