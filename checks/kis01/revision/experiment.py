"""Marc's experiment with Sal's jar. Most tries do nothing. The reason for trying two things comes from what the child saw."""

RULES = r"""
// The rules of the jar, apart from its picture. One warmth and one light wake the dots, and only together.
const GMQJar=(()=>{
 const things=[['shake','Shake it'],['warm','Warm it'],['cool','Cool it'],['red','Red light'],['yellow','Yellow light'],['blue','Blue light']];
 const lights=['red','yellow','blue'],ids=things.map(t=>t[0]);
 const did={shake:'shaking',warm:'warm water',cool:'cold water',red:'red light',yellow:'yellow light',blue:'blue light'};
 // Each group is counted out by the dots. The last number is the one the child sends.
 const steady=[[3,6,9,12],[2,5,8,11],[3,5,7,9],[4,6,8,10],[1,5,9,13],[2,6,10,14],[4,7,10,13]];
 const growing=[[3,4,6,9,13],[4,5,7,10,14],[1,3,6,10,15],[2,4,7,11,16]];
 const pick=(list,rnd,not)=>{const rest=list.filter(x=>String(x)!==String(not));return rest[Math.floor(rnd()*rest.length)]};
 const fresh=(rnd=Math.random)=>({need:[rnd()<.5?'warm':'cool',lights[Math.floor(rnd()*3)]],log:[],part:'try',groups:null,misses:0,shown:0,sent:0});
 const key=t=>[...t].sort((a,b)=>ids.indexOf(a)-ids.indexOf(b)).join('+');
 function restore(d){
  if(!d||typeof d!=='object'||!Array.isArray(d.need)||!['warm','cool'].includes(d.need[0])||!lights.includes(d.need[1]))return null;
  if(!Array.isArray(d.log)||!d.log.every(k=>typeof k==='string'&&k.split('+').every(x=>ids.includes(x))))return null;
  if(!['try','steady','growing','done'].includes(d.part))return null;
  const list=d.part==='steady'?steady:d.part==='growing'?growing:null;
  if(list&&!list.some(g=>String(g)===String(d.groups)))return null;
  d.misses=Number.isInteger(d.misses)&&d.misses>0?d.misses:0;d.sent=0;
  return d;
 }
 const singles=d=>d.log.filter(k=>!k.includes('+')),pairs=d=>d.log.filter(k=>k.includes('+'));
 // What the dots do. A pair does what its two things do. Warm and cold cancel out.
 function act(d,picked){
  const both=picked.includes('warm')&&picked.includes('cool');
  const heat=!both&&picked.includes(d.need[0]),light=picked.includes(d.need[1]);
  return {heat,light,both,wake:heat&&light,shake:picked.includes('shake')};
 }
 function test(d,picked,rnd=Math.random){
  const r=act(d,picked),k=key(picked);
  if(!d.log.includes(k))d.log.push(k);
  if(r.wake){d.part='steady';d.groups=pick(steady,rnd);d.misses=0}
  return r;
 }
 const Cap=t=>t[0].toUpperCase()+t.slice(1);
 function saw(d,k){
  const p=k.split('+'),r=act(d,p);
  if(r.wake)return 'The dots woke up!';
  if(r.both)return 'The water stayed the same. Nothing happened.';
  if(r.heat)return 'The dots rose a little. Then they stopped.';
  if(r.light)return 'One dot flickered once.';
  return r.shake&&p.length===1?'The water moved the dots. Then they sank.':'Nothing happened.';
 }
 // First what happened, then the thought it leads to.
 function words(d,picked){
  const r=act(d,picked),other=x=>did[picked.find(p=>p!==x)];
  if(picked.length===1){
   const [p]=picked;
   if(p==='shake')return ['The dots swirl around. Then they sink again.','The water moved them. They didn’t move by themselves.'];
   if(r.heat)return ['The dots rise a little, all by themselves! Then they stop.','They noticed the '+did[p]+'. But something is still missing.'];
   if(r.light)return ['One dot flickers. Then nothing.','Did it notice the '+did[p]+'?'];
   return ['Nothing happens.',p==='warm'||p==='cool'?Cap(did[p])+' didn’t change anything.':'The dots don’t seem to notice '+did[p]+'.'];
  }
  if(r.wake)return ['The dots wake up!',Cap(did[d.need[0]])+' wasn’t enough. '+Cap(did[d.need[1]])+' wasn’t enough. The dots needed both!'];
  if(r.both)return ['Nothing happens.','We warmed the water and cooled it. It ended up the same as before.'];
  if(r.heat)return ['The dots rise a little. Then they stop.','That’s what '+did[d.need[0]]+' does. Adding '+other(d.need[0])+' made no difference.'];
  if(r.light)return ['One dot flickers. Then nothing.','That’s what '+did[d.need[1]]+' does. Adding '+other(d.need[1])+' made no difference.'];
  return ['Nothing happens.','It isn’t these two together. That’s one pair we can cross out.'];
 }
 // Why try two things? The reason uses the child's own results.
 function why(d){
  const one=singles(d),heat=one.includes(d.need[0]),light=one.includes(d.need[1]);
  if(heat&&light)return Cap(did[d.need[0]])+' made the dots rise. '+Cap(did[d.need[1]])+' made one flicker. Each one helped a little, but neither was enough. A plant needs water and sunlight to grow. Maybe the dots need two things at the same time, too.';
  if(heat||light)return Cap(did[heat?d.need[0]:d.need[1]])+(heat?' made the dots rise. Then they stopped.':' made one dot flicker. Then it stopped.')+' So it helped, but it wasn’t enough. A plant needs water and sunlight to grow. Maybe the dots need two things at the same time, too.';
  return 'We’ve tried '+(['three','four','five','six'][one.length-3]||'a few')+' things, one at a time. None of them woke the dots. A plant won’t grow with only water. It needs sunlight, too. Maybe the dots need two things at the same time.';
 }
 function answer(d,n,rnd=Math.random){
  const next=d.groups[d.groups.length-1];
  if(n===next){
   d.misses=0;
   if(d.part==='steady'){d.part='growing';d.groups=pick(growing,rnd);return 'next'}
   d.part='done';d.groups=null;return 'done';
  }
  if(d.groups.slice(0,-1).includes(n))return 'copy';
  d.misses++;d.groups=pick(d.part==='steady'?steady:growing,rnd,d.groups);
  return 'miss';
 }
 return {things,ids,did,steady,growing,fresh,restore,singles,pairs,act,test,saw,words,why,answer,key};
})();
"""

SCENE = r"""
const jarCard='For waking the green dots in Sal’s jar.';
s.jarTest=GMQJar.restore(s.jarTest)||undefined;if(!s.jarTest)delete s.jarTest;
const jarAwake=()=>s.jarTest?.part==='done';
const rainbow=['#ff5a5f','#ff9f43','#ffe14d','#5be37d','#4db8ff','#b983ff'];
// After the experiment the jar keeps its colors, in every picture of it.
const jarLook=jar=>jarAwake()?{glow:()=>.7,dark:.3,color:i=>rainbow[(i+Math.floor(jar.time*1.6))%6]}:{};
function jarThing(id){
 const lamp=c=>'<path d="M20 78V52L42 30" stroke="#8fa9ba" stroke-width="6" fill="none"/><path d="M36 14L62 40L46 50L28 32Z" fill="#4f7490" stroke="#cfe0ea" stroke-width="2"/><path d="M62 40L92 62L70 84L46 50Z" fill="'+c+'" opacity=".85"/><rect x="8" y="76" width="26" height="8" rx="4" fill="#8fa9ba"/>';
 return '<svg aria-hidden="true" viewBox="0 0 100 92">'+({
  shake:'<rect x="34" y="14" width="32" height="12" rx="4" fill="#4f86bd"/><rect x="30" y="26" width="40" height="52" rx="10" fill="#a9d8cd" stroke="#e6f3f3" stroke-width="3"/><path d="M20 30Q10 50 20 70M80 30Q90 50 80 70M10 38Q3 50 10 62M90 38Q97 50 90 62" stroke="#ffd97b" stroke-width="4" fill="none" stroke-linecap="round"/>',
  warm:'<rect x="12" y="62" width="76" height="20" rx="9" fill="#e0693f" stroke="#ffc49a" stroke-width="3"/><path d="M28 52Q20 42 28 32T28 12M50 52Q42 42 50 32T50 12M72 52Q64 42 72 32T72 12" stroke="#ffb067" stroke-width="5" fill="none" stroke-linecap="round"/>',
  cool:'<path d="M50 8V84M17 27L83 65M83 27L17 65" stroke="#a8e4ff" stroke-width="6" stroke-linecap="round"/><path d="M40 14L50 24L60 14M40 78L50 68L60 78M20 38L33 36L29 23M80 54L67 56L71 69M80 38L67 36L71 23M20 54L33 56L29 69" stroke="#a8e4ff" stroke-width="4" fill="none" stroke-linecap="round"/>',
  red:lamp('#ff5b57'),yellow:lamp('#ffe056'),blue:lamp('#4fa8ff')}[id])+'</svg>';
}
function jarExperiment(){
 const d=s.jarTest??=GMQJar.fresh();s.tilted=true;save();
 say('Sal’s jar');
 const root=document.createElement('section');root.className='jx';$('actions').append(root);
 const calm=window.matchMedia('(prefers-reduced-motion: reduce)').matches,jar=drawnJar(0);
 const tint={red:'#ff4b48',yellow:'#ffd93b',blue:'#3f9dff'};
 root.innerHTML='<div class="jxScene"><svg viewBox="0 0 600 400" role="img" aria-label="Sal’s jar on the table, with a lamp beside it"><defs>'+
  '<linearGradient id="jxRoom" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#17344f"/><stop offset="1" stop-color="#0d2136"/></linearGradient>'+
  '<linearGradient id="jxBeam" x1="0" y1="0" x2="1" y2="0"><stop class="jxTint" stop-opacity=".95"/><stop offset="1" class="jxTint" stop-opacity=".25"/></linearGradient></defs>'+
  '<rect width="600" height="400" fill="url(#jxRoom)"/><path d="M0 336H600V400H0Z" fill="#d9dfe0"/><path d="M0 336H600" stroke="#fff" stroke-width="3"/><path d="M0 390H600V400H0Z" fill="#8ea3b0"/>'+
  '<ellipse cx="318" cy="366" rx="150" ry="17" fill="#0a1c2c" opacity=".25"/><rect class="jxNight" width="600" height="400" fill="#030d1a" opacity="0"/>'+
  '<g class="jxWarm" opacity="0"><rect x="196" y="352" width="244" height="24" rx="11" fill="#e0693f" stroke="#ffc49a" stroke-width="3"/></g>'+
  '<g class="jxCool" opacity="0"><rect x="196" y="352" width="244" height="24" rx="8" fill="#9fdcf7" stroke="#effbff" stroke-width="3"/><path d="M222 358L236 370M268 358L282 370M314 358L328 370M360 358L374 370M404 358L418 370" stroke="#fff" stroke-width="3"/></g>'+
  '<g transform="translate(204 22) scale(.81)">'+jar.markup+'</g>'+
  '<g class="jxHeat" opacity="0" stroke="#ffb067" stroke-width="6" fill="none" stroke-linecap="round"><path d="M178 330Q164 306 178 282T178 234"/><path d="M458 330Q472 306 458 282T458 234"/></g>'+
  '<g class="jxFrost" opacity="0" stroke="#d9f5ff" stroke-width="5" stroke-linecap="round"><path d="M172 250V290M155 260L189 280M189 260L155 280M464 210V250M447 220L481 240M481 220L447 240M470 300V326M459 306L481 320M481 306L459 320"/></g>'+
  '<g class="jxLight" opacity="0"><path d="M126 136L236 92L452 60V338L214 336Z" fill="url(#jxBeam)" opacity=".62"/><circle cx="118" cy="146" r="17" fill="currentColor"/><circle cx="118" cy="146" r="9" fill="#fff" opacity=".8"/></g>'+
  '<g class="jxLamp"><path d="M58 344V214L82 164" stroke="#8fa9ba" stroke-width="11" fill="none" stroke-linejoin="round"/><path d="M62 128L104 112L128 164L92 186Z" fill="#4f7490" stroke="#cfe0ea" stroke-width="4" stroke-linejoin="round"/><ellipse cx="117" cy="139" rx="11" ry="29" transform="rotate(-24 117 139)" fill="#26445c" stroke="#cfe0ea" stroke-width="3"/><rect x="24" y="338" width="70" height="16" rx="8" fill="#4f7490" stroke="#cfe0ea" stroke-width="3"/></g>'+
  '</svg></div><div class="jxDesk"><div class="jxSay" aria-live="polite"></div><div class="jxRows"></div><div class="jxWork"></div></div>';
 const q=c=>root.querySelector(c),svg=q('svg'),sayBox=q('.jxSay'),rows=q('.jxRows'),work=q('.jxWork');jar.bind(svg);

 // The picture. Everything eases towards where it should be, so nothing jumps.
 const now={low:1,dark:0,warm:0,cool:0,light:0,flick:0,blink:0,rainbow:0},to={...now};
 let color='#fff',busy=false,seq=[],jobs=[],last=0,rings=[];
 const at=(t,f)=>jobs.push([jar.time+t,f]);
 const show=()=>{
  const lit=now.blink>.5;
  jar.draw({low:now.low,dark:now.dark,
   glow:i=>now.rainbow>.3?.75:lit?1:i===4?now.flick:0,
   color:now.rainbow>.3?i=>rainbow[(i+Math.floor(jar.time*2.2))%6]:undefined});
  q('.jxWarm').setAttribute('opacity',now.warm);q('.jxHeat').setAttribute('opacity',now.warm*(.65+.35*Math.sin(jar.time*4)));
  q('.jxCool').setAttribute('opacity',now.cool);q('.jxFrost').setAttribute('opacity',now.cool);
  const l=q('.jxLight');l.setAttribute('opacity',now.light);l.setAttribute('color',color);root.querySelectorAll('.jxTint').forEach(x=>x.setAttribute('stop-color',color));q('.jxNight').setAttribute('opacity',Math.min(.8,now.dark*1.2));
  const g=jar.rings();
  g.innerHTML=now.rainbow>.3?rainbow.map((c,i)=>{const k=calm?(i+1)/6.5:((jar.time*.28+i/6)%1);return '<ellipse cx="139" cy="268" rx="'+(k*175).toFixed(0)+'" ry="'+(k*150).toFixed(0)+'" fill="none" stroke="'+c+'" stroke-width="17" opacity="'+(.95*(1-k*.55)*now.rainbow).toFixed(2)+'"/>'}).join(''):'';
 };
 const frame=t=>{
  if(!root.getClientRects().length)return;
  const gap=last?Math.min(.05,(t-last)/1000):0;last=t;
  jar.move(gap);
  for(const k in now)now[k]+=(to[k]-now[k])*Math.min(1,gap*(k==='blink'?40:k==='flick'?16:k==='low'?2.2:6));
  const due=jobs.filter(j=>j[0]<=jar.time);jobs=jobs.filter(j=>j[0]>jar.time);due.forEach(j=>j[1]());
  show();window.requestAnimationFrame(frame);
 };
 const rest=()=>Object.assign(to,{low:1,warm:0,cool:0,light:0,flick:0});

 const tell=(first,then='')=>{sayBox.innerHTML='<p><b></b> <span></span></p>';sayBox.querySelector('b').textContent=first;sayBox.querySelector('span').textContent=then};
 const btn=(text,fn,cls='')=>{const b=document.createElement('button');b.type='button';b.textContent=text;b.className=cls;b.onclick=()=>{if(!busy)fn()};return b};
 const put=(...els)=>work.replaceChildren(...els.filter(Boolean));
 const box=(cls,...els)=>{const x=document.createElement('div');x.className=cls;x.append(...els);return x};
 const book=()=>d.log.length?btn('Our notebook',notebook,'jxBook'):null;
 let back=()=>choose(1);

 function notebook(){
  const list=document.createElement('ol');
  for(const k of d.log){const li=document.createElement('li'),b=document.createElement('b'),t=document.createElement('span');
   const w=k.split('+').map(x=>GMQJar.did[x]).join(' and ');b.textContent=w[0].toUpperCase()+w.slice(1);t.textContent=GMQJar.saw(d,k);li.append(b,t);list.append(li)}
  tell('Our notebook','What did each try do?');put(box('jxNotes',list),btn('Close the notebook',()=>back(),'jxGold'));
 }
 // Trying things. `many` is one or two.
 function choose(many){
  back=()=>choose(many);
  let picked=[];
  if(many===2){
   const tried=GMQJar.pairs(d).length;
   tell('Pick two things to try together.',tried>=2?'Look back at our notebook. Which things made the dots do something?':'Why do you think they might work?');
  }else if(!d.log.length)tell('Could these dots be aliens?','They came from another planet. If they’re alive, they might notice when something changes. Let’s change one thing and watch.');
  else tell('What should we change next?','Let’s change one thing and watch the dots.');
  const go=many===2?btn('Test them together',()=>run(picked),'jxGold'):null;if(go)go.disabled=true;
  const tray=box('jxTray',...GMQJar.things.map(([id,name])=>{
   const b=btn('',()=>{
    if(many===1)return run([id]);
    picked=picked.includes(id)?picked.filter(x=>x!==id):[...picked,id].slice(-2);
    tray.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',picked.includes(x.dataset.thing)));go.disabled=picked.length!==2;
   });
   b.dataset.thing=id;b.innerHTML=jarThing(id)+'<span>'+name+'</span>';if(many===2)b.setAttribute('aria-pressed','false');return b}));
  const ready=GMQJar.singles(d).length>=3;
  put(tray,box('jxFoot',...[go,ready?btn(many===2?'Test one at a time':'Try two at the same time',()=>choose(many===2?1:2)):null,book()].filter(Boolean)));
 }
 function run(picked){
  busy=true;rows.replaceChildren();put();
  tell(picked.map(p=>({shake:'You shake the jar.',warm:'You warm the water.',cool:'You cool the water.',red:'You shine the red light.',yellow:'You shine the yellow light.',blue:'You shine the blue light.'})[p]).join(' '),'Watch the dots …');
  const first=GMQJar.singles(d).length<3,r=GMQJar.test(d,picked);save();
  if(picked.includes('warm'))to.warm=1;if(picked.includes('cool'))to.cool=1;
  const l=picked.filter(p=>tint[p]);
  if(l.length){color=l.length===2?{red_yellow:'#ff9a3c',red_blue:'#b06bff',yellow_blue:'#5fdc8a'}[GMQJar.key(l).replace('+','_')]:tint[l[0]];to.light=1}
  if(r.shake){if(!calm)jar.tip([.1,-.3],[.45,.3],[.8,-.26],[1.15,.2],[1.5,0]);to.low=.15;if(!r.heat)at(2,()=>to.low=1)}
  if(r.wake){at(1.2,()=>{to.low=0});at(2,()=>{to.dark=.72;to.blink=1});at(2.5,()=>to.blink=0)}
  else{
   if(r.heat)at(1.1,()=>{to.low=.45});
   if(r.light)at(1.9,()=>{to.flick=1;at(.28,()=>to.flick=0)});
  }
  at(r.wake?3.2:3.4,()=>{
   busy=false;const [a,b]=GMQJar.words(d,picked);tell(a,b);
   if(r.wake)return put(btn('Watch them',()=>listen(),'jxGold'));
   rest();
   const n=GMQJar.singles(d).length;
   if(n<3){back=()=>choose(1);return put(btn('Try something else',()=>choose(1),'jxGold'),book())}
   // The third try is where the big thought comes in.
   if(first||picked.length===1&&!GMQJar.pairs(d).length)return put(btn('Hmm …',wonder,'jxGold'));
   forks();
  });
 }
 function wonder(){tell('Hmm.',GMQJar.why(d));forks()}
 function forks(){
  back=()=>{const p=d.log[d.log.length-1].split('+');tell(...GMQJar.words(d,p));forks()};
  const left=GMQJar.ids.length-GMQJar.singles(d).length;
  put(btn('Try two at the same time',()=>choose(2),'jxGold'),btn(left?'Keep testing one at a time':'Test one thing again',()=>choose(1)),book());
 }

 // The dots send groups of blinks. Every blink leaves a mark, so nobody has to remember it.
 function row(name,cls=''){const el=box('jxRow '+cls),b=document.createElement('b'),marks=document.createElement('span');b.textContent=name;el.append(b,marks);el.mark=()=>marks.append(document.createElement('i'));el.count=()=>marks.children.length;el.wipe=()=>marks.replaceChildren();rows.append(el);return el}
 function listen(intro){
  const groups=d.groups.slice(0,-1);
  root.classList.add('counting');busy=true;rows.replaceChildren();put();Object.assign(to,{low:0,dark:.72,warm:d.need[0]==='warm'?1:0,cool:d.need[0]==='cool'?1:0,light:0});
  tell(...(intro||(d.part==='steady'?['The dots are blinking together!','We’ll make a mark for every blink.']:['The dots are blinking again!','We’ll make a mark for every blink.'])));
  let t=1.4;
  groups.forEach((n,g)=>{let r;at(t-.2,()=>r=row('Group '+(g+1)));
   for(let i=0;i<n;i++){at(t,()=>{to.blink=1;r.mark()});at(t+.2,()=>to.blink=0);t+=.42}t+=.9});
  at(t-.4,()=>{busy=false;reply()});
 }
 const waiting=['Now they’ve stopped.','Are they waiting for us to answer? If this is a pattern, what comes next?'];
 function reply(a=waiting){
  tell(...a);root.querySelector('.jxRow.you')?.remove();
  const you=row('You','you');
  const flash=btn('Flash the lamp',()=>{if(you.count()>=20)return;you.mark();color=tint[d.need[1]];to.light=1;now.light=1;at(.16,()=>to.light=0);send.disabled=undo.disabled=false},'jxGold');
  const undo=btn('Erase',()=>{you.wipe();send.disabled=undo.disabled=true}),send=btn('Send',()=>answer(you.count()));
  undo.disabled=send.disabled=true;
  put(box('jxFoot',flash,undo,send),btn('Watch them again',()=>listen()));
 }
 function answer(n){
  const was=d.part,misses=d.misses,r=GMQJar.answer(d,n);save();
  if(r==='copy')return reply(['You sent '+n+'. The dots keep waiting.','They already sent '+n+'. Maybe they want to know what comes next.']);
  busy=true;put();
  if(r==='miss'){
   to.dark=.8;to.low=1;tell('You sent '+n+'. The dots go dark.',misses?'How many more blinks are in each group than in the group before?':'That didn’t fit their pattern. Look how each group grows.');
   at(3.2,()=>{busy=false;put(btn('Watch their new pattern',()=>listen(),'jxGold'))});return;
  }
  for(let i=0;i<4;i++){at(.2+i*.36,()=>to.blink=1);at(.38+i*.36,()=>to.blink=0)}
  if(r==='next'){tell('The dots blink back! They understood you!','You found what comes next. Now they’re sending a harder pattern.');at(2.6,()=>{busy=false;put(btn('Watch the new pattern',()=>listen(),'jxGold'))});return}
  tell('The dots blink back!','Something is happening …');at(1.9,()=>{busy=false;finish(true)});
 }
 function finish(fresh){
  root.classList.remove('counting');rows.replaceChildren();Object.assign(to,{rainbow:1,dark:.6,low:0,blink:0,warm:0,cool:0,light:0});
  tell('Every color of the rainbow!','They’re alive! You just talked to alien life from another planet!');
  const call=()=>{
   const again=S.cards.some(c=>c.why===jarCard),face=document.createElement('img'),line=document.createElement('p');
   face.src=roomArt.B6_1;face.alt='Sal';
   line.textContent=again?'“Aliens! In MY jar! I still can’t sit still!”':'“AAAH! Cadet! My jar is GLOWING! They’re alive! That’s real alien life from another planet, and YOU got it to answer! Come to Navigation Bay, quick! I’ve got something for you!”';
   tell('Sal calls from Navigation Bay!');put(box('jxSal',face,line),book())};
  if(!fresh)return call();
  put();at(4,call);
  drawFurniture('survey',host.engine.roomEls.ks_survey);
 }
 if(d.part==='done'){Object.assign(now,{rainbow:1,low:0,dark:.6});finish(false)}
 else if(d.part==='try'){if(GMQJar.singles(d).length>=3)wonder();else choose(1)}
 else put(btn('Watch the dots',()=>listen(),'jxGold')),Object.assign(now,{low:0,dark:.72}),Object.assign(to,{low:0,dark:.72}),tell('The dots are still awake.','They want to tell us something.');
 show();window.requestAnimationFrame(frame);
}
"""

CSS = """
/* It hangs from the top, so the picture stays still while the words change. */
dialog#closeLook:has(.jx){margin:max(6px,3dvh) auto auto;width:min(98vw,1060px);max-width:98vw;max-height:98dvh;padding:12px 14px;background:linear-gradient(145deg,#123859,#08182f 70%)}
#closeLook:has(.jx) #msg{display:none}
#closeLook:has(.jx) .return{margin-top:8px}
#closeLook .jx{width:100%;display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:16px;align-items:start;color:#eff7ff;font:600 20px/1.32 system-ui,sans-serif}
#closeLook .jxScene svg{display:block;width:100%;height:auto;max-height:66dvh;border-radius:14px}
#closeLook .jxDesk{display:grid;gap:10px;align-content:start;min-width:0}
#closeLook .jxSay p{margin:0}
#closeLook .jxSay b{color:#ffe08d}
#closeLook .jxWork{display:grid;gap:9px}
#closeLook .jx button{margin:0;min-height:48px;padding:8px 13px;border:1px solid #6893b2;border-radius:13px;background:linear-gradient(#295677,#143252);color:#f0f8ff;font:750 18px/1.15 system-ui,sans-serif;touch-action:manipulation}
#closeLook .jx button:disabled{opacity:.5}
#closeLook .jx .jxGold{background:linear-gradient(#fff2a6,#ffc352);color:#122744;border-color:#fff0ae}
#closeLook .jxTray{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
#closeLook .jxTray button{display:grid;justify-items:center;gap:3px;padding:7px 4px;font-size:17px}
#closeLook .jxTray svg{width:min(62px,60%);height:auto;pointer-events:none}
#closeLook .jxTray button[aria-pressed=true]{background:#ffe08d;color:#10243d;border-color:#fff3be;box-shadow:0 0 0 3px #ffc352}
#closeLook .jxTray button[aria-pressed=true] svg{background:#17344f;border-radius:9px}
#closeLook .jxFoot{display:flex;flex-wrap:wrap;gap:8px}
#closeLook .jxFoot button{flex:1 1 auto}
#closeLook .jxRows{display:grid;gap:5px}
#closeLook .jxRows:empty{display:none}
#closeLook .jxRow{display:grid;grid-template-columns:78px minmax(0,1fr);align-items:center;min-height:20px;font-size:16px}
#closeLook .jxRow b{color:#c6dcea}
#closeLook .jxRow.you b{color:#ffe08d}
#closeLook .jxRow span{display:flex;flex-wrap:wrap;gap:3px 4px}
#closeLook .jxRow i{width:12px;height:12px;border-radius:50%;background:#dcff7d;box-shadow:0 0 6px #b9ff5a}
#closeLook .jxRow.you i{background:#ffe08d;box-shadow:0 0 6px #ffc352}
#closeLook .jxRow i:nth-child(5n){margin-right:7px}
#closeLook .jxNotes{max-height:36dvh;overflow:auto;background:#fff7dc;color:#152c44;border-radius:12px;padding:8px 12px}
#closeLook .jxNotes ol{margin:0;padding:0;list-style:none;display:grid;gap:6px}
#closeLook .jxNotes li{border-bottom:1px solid #d9c99a;padding-bottom:5px;font-size:17px;line-height:1.25}
#closeLook .jxNotes li b{display:block;color:#152c44}
@media(max-width:899px){
 #closeLook .jx{grid-template-columns:minmax(0,1fr);gap:10px}
 #closeLook .jxScene svg{max-height:46dvh}
}
#closeLook .jxSal{display:grid;grid-template-columns:auto minmax(0,1fr);gap:12px;align-items:center;background:#fff7dc;color:#152c44;border-radius:14px;padding:10px 12px}
#closeLook .jxSal img{height:clamp(96px,17dvh,150px);width:auto}
#closeLook .jxSal p{margin:0;font-weight:750}
@media(prefers-reduced-motion:no-preference){
 #closeLook .jxSal img{animation:jxJump .55s ease-in-out 9 alternate}
}
@keyframes jxJump{from{transform:translateY(5px) rotate(-3deg)}to{transform:translateY(-9px) rotate(4deg)}}
@media(max-width:520px){
 dialog#closeLook:has(.jx){padding:8px 10px}
 #closeLook .jx{font-size:17px;line-height:1.27;gap:7px}
 #closeLook .jxScene svg{max-height:33dvh}
 #closeLook .jx button{font-size:16px;min-height:44px;padding:6px 9px}
 #closeLook .jxTray button{font-size:14.5px;gap:1px;padding:4px 2px}
 #closeLook .jxTray svg{width:34px}
 #closeLook .jxTray{gap:6px}
 #closeLook .jxWork,#closeLook .jxDesk{gap:7px}
 #closeLook .jxRow{grid-template-columns:66px minmax(0,1fr);font-size:14.5px;min-height:15px}
 #closeLook .jxRow i{width:10px;height:10px}
 #closeLook .jxRows{gap:3px}
}
@media(max-width:350px){
 #closeLook .jx{font-size:16px;gap:5px}
 #closeLook .jx.counting .jxScene svg{max-height:20dvh}
 #closeLook .jx.counting button{min-height:42px;padding:4px 7px}
}
"""


def apply(html: str) -> str:
    def patch(old, new):
        nonlocal html
        assert html.count(old) == 1, (html.count(old), old[:90])
        html = html.replace(old, new)

    patch("function drawnJar(rest){", RULES.lstrip("\n") + "function drawnJar(rest){")
    patch("function sloshingJar(){\n", SCENE.lstrip("\n") + "function sloshingJar(){\n")
    patch(" body.onCase .place{max-width:calc(100% - 165px);font-size:16px}", " body.onCase .place{max-width:calc(100% - 165px);font-size:16px}\n}" + CSS + "@media(max-width:700px){")
    # The question on the tilt screen leads to the experiment.
    patch("say('The water sloshes, and tiny green dots swirl around. Are they alive? Sal doesn’t know yet.',[['Back',fieldReport],leave]);",
          "say(jarAwake()?'The water sloshes, and the rainbow dots swirl around. They’re alive!':'The water sloshes, and tiny green dots swirl around. Could they be alien life? Sal doesn’t know yet.',\n"
          "   [[jarAwake()?'Watch the dots':s.jarTest?'Go on with the experiment':'Find out',jarExperiment,true],['Back',fieldReport],leave]);")
    patch("Sal filled this jar with water from the island in these photos. There’s something in it! Tilt the jar and take a look.",
          "Sal brought this water back from another planet! It came from the island in these photos. There’s something in it. Tilt the jar and take a look.")
    patch("You asked about the water. I brought some back in this jar. What happens when you tilt it?",
          "You asked about the water. I brought some back from that planet in this jar! What happens when you tilt it?")
    patch(" const call=s.kisQuestion==='hill'?", " const call=jarAwake()?'Rainbow colors glow in Sal’s jar. It’s alien life from another planet!':s.kisQuestion==='hill'?")
    # Sal's own words, once the dots have answered.
    patch(" const reply=salReplies[s.report]||'I brought that jar back from the island. I’m checking the map now.';",
          " const reply=jarAwake()?'Aliens! In MY jar! I still can’t sit still! I have to go back and say hello.':salReplies[s.report]||'I brought that jar back from the island. I’m checking the map now.';")
    patch(" get question(){\n   if(s.report==='I see green dots.')", " get question(){\n   if(jarAwake())return '“There’s life on another planet, and you found it! I’m telling everyone on Earth!”';\n   if(s.report==='I see green dots.')")
    patch(" const reply=text=>()=>salSays('“'+text+'”',back);\n function ask(){\n",
          " const reply=text=>()=>salSays('“'+text+'”',back);\n function ask(){\n"
          "   if(jarAwake()&&!S.cards.some(c=>c.why===jarCard))return salSays('Sal says, “You did it! YOU DID IT! I carried that jar all the way from another planet, and it was full of alien life! Wait until Earth hears about this! Here, you earned it!”',[['Thank you!',()=>awardOnce(jarCard)]]);\n")
    patch("(s.tilted?many(11,i=>circle(23+41*i%53,41+31*i%43,3.5,'#4d8e47','#2a6b48',1)):'')",
          "(s.tilted?many(11,i=>circle(23+41*i%53,41+31*i%43,3.5,s.jarTest?.part==='done'?['#ff5a5f','#ff9f43','#ffe14d','#5be37d','#4db8ff','#b983ff'][i%6]:'#4d8e47',s.jarTest?.part==='done'?'#fff':'#2a6b48',1)):'')")
    return html
