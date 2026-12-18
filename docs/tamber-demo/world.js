
const canvas=$('world'),ctx=canvas.getContext('2d'),stage=$('stage'),images={},clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function sprite(n){if(!images[n]){const im=new Image();im.src=art(n);images[n]=im}return images[n]}
for(const n of ['ts02','front','right','back',...['R','B','F'].flatMap(k=>[1,2,3,4].map(i=>'walk_'+k+'_'+i))])sprite(n);
function background(){return perch?'ts01':here('ts10')&&s.escaped?'ts10x':here('tc02')&&s.hum?'tc02b':here('tc07')&&s.shutter?'tc07c':here('tc09')&&s.door?'tc09b':here('tc12')&&s.bar?'tc12b':s.room}
function inside(x,y,poly){let yes=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){let [a,b]=poly[i],[c,d]=poly[j];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)yes=!yes}return yes}
function safe(x,y){return x>50&&x<1950&&inside(x,y,where().floor)&&!where().blocks.some(p=>inside(x,y,p))}
function clearPath(a,b){const n=Math.ceil(dist(a,b)/3);for(let i=1;i<=n;i++)if(!safe(a.x+(b.x-a.x)*i/n,a.y+(b.y-a.y)*i/n))return false;return true}
let nodes=[],W,H,cx=1000,viewW=0,viewH=0,topY=0,pan=null,focus=null;
function grid(){
 nodes=[];const dic=new Map();
 for(let y=290;y<1050;y+=10)for(let x=60;x<1960;x+=10)if(safe(x,y)){
 const id=y*1000+x/10,node={x,y,adj:[]};nodes.push(node);dic.set(id,node);
 for(const delta of [1,10000,10001,9999]){let n=dic.get(id-delta);if(n&&clearPath(n,node)){node.adj.push(n);n.adj.push(node)}}}
 // Discard isolated pixels between the edge of the painting and solid scenery.
 const [x,y]=where().start,component=new Set([nearest({x,y})]);
 for(const node of component)for(const next of node.adj)component.add(next);
 nodes=Array.from(component)
}
function nearest(pt){return nodes.reduce((a,b)=>dist(b,pt)<dist(a,pt)?b:a)}
function route(pt){
 // Travel time favours the close side of an obstacle when perspective makes the back route slower.
 const start=nodes.reduce((a,b)=>(!a||dist(b,hero)<dist(a,hero))&&clearPath(hero,b)?b:a,null)||nearest(hero);
 const end=nearest(pt);
 if(clearPath(hero,end))return [end];
 const via=new Map([[start,null]]),cost=new Map([[start,0]]),heap=[];
 const metric=(a,b)=>Math.hypot(a.x-b.x,1.55*(a.y-b.y));
 function push(n,score){
  let i=heap.length;
  while(i>0){let parent=(i-1)>>1;if(heap[parent].score<=score)break;heap[i]=heap[parent];i=parent}
  heap[i]={n,score}
 }
 function pop(){
  const first=heap[0],tail=heap.pop();let i=0;
  if(heap.length){
   while(2*i+1<heap.length){let c=2*i+1;if(c+1<heap.length&&heap[c+1].score<heap[c].score)c++;
    if(heap[c].score>=tail.score)break;heap[i]=heap[c];i=c}
   heap[i]=tail
  }
  return first.n
 }
 const done=new Set();push(start,0);
 while(heap.length){
  const a=pop();if(a===end)break;if(done.has(a))continue;done.add(a);
  for(const n of a.adj){
   if(done.has(n))continue;
   const next=cost.get(a)+metric(a,n)/suitHeight((a.y+n.y)/2);
   if(next>=(cost.get(n)??Infinity))continue;
   via.set(n,a);cost.set(n,next);push(n,next+metric(n,end)/285)
  }
 }
 let out=[];for(let n=end;n;n=via.get(n))out.unshift(n);
 let p=hero,path=[];while(out.length){let i=out.length-1;while(i>0&&!clearPath(p,out[i]))i--;p=out[i];path.push(p);out=out.slice(i+1)}return path
}
function dropSpot(){let spots=Object.keys(s.left).filter(onGround).map(k=>s.left[k]);let list=nodes.filter(n=>spots.every(o=>dist(n,o)>118)&&dist(hero,n)>99&&n.y>665&&n.y<947&&n.x>100&&n.x<1900);
 let p=list.length?list.reduce((a,b)=>dist(a,hero)<dist(b,hero)?a:b):hero;return {x:p.x,y:p.y}}
function moveTo(box,fn,label,key){
 if(perch)return descend();
 if(walking&&walking.key===key&&key)return;
 const [x1,y1,x2,y2]=box,pt={x:(x1+x2)/2,y:y2},path=route(pt),end=path.at(-1);
 focus={...pt,y:(y1+y2)/2,until:performance.now()+1150,label};
 if(dist(hero,end)<(key?48:8)&&clearPath(hero,end)){walking=null;return fn()}
 walking={path,key,end,fn,phase:walking?.phase||0,t:walking?.t||0};prev=performance.now()
}
function layout(){
 W=stage.clientWidth;H=stage.clientHeight;
 const tall=H>W*.84,margin=tall?(W<581?128:90):0,bt=tall?$('routes').offsetHeight:0;
 viewH=Math.max(Math.min(H-margin-bt,W*.95),W*.5625);
 if(!tall)viewH=Math.min(viewH,H*1.08);
 viewW=viewH*16/9;topY=margin+(H-margin-bt-viewH)/2;
 canvas.style.width=viewW+'px';canvas.style.height=viewH+'px';canvas.style.top=topY+'px';camera()
}
function camera(){
 let k=Math.min(1000,W/viewW*1000);cx=clamp(cx,k,2000-k);canvas.style.left=(W/2-cx*viewW/2000)+'px'
}
new ResizeObserver(layout).observe(stage);
function scene(old){
 grid();const [x,y,dir]=where().start,n=nearest({x,y});hero={x:n.x,y:n.y,dir};cx=here('ts02')?655:n.x;pan=null;focus=null;
 stage.style.setProperty('--bg','url('+art(background())+')');layout();
 canvas.animate([{opacity:.15},{opacity:1}],{duration:330});
 for(let w of ways())sprite(w[3])
}
function zoomTree(){focus=null;cx=1000;layout();canvas.animate([{transform:'translateY(7%) scale(1.25)',opacity:.3},{transform:'none',opacity:1}],{duration:700})}
function propList(){
 let a=[];function put(k,id,...p){a.push({k,id,box:p})}
 switch(s.room){
 case 'ts03':if(s.lanternSeen&&!s.found.lantern)put('tp3_lantern_dark','spare_lantern',1490,520,1595,685);break;
 case 'ts06':if(!s.found.basket)put('tp3_basket','basket',610,733,770,840);if(!s.found.scrub)put('tp3_scrub','scrubbing_stone',334,682,452,751);break;
 case 'tc01':put('tp6_slab','entrance_slab',812,74,1188,454);break;
 case 'tc03':put('tp4_bowl','tipping_bowl',1310,770,1450,870);if(s.mat&&!s.found.top)put('tp4_top','humming_top',1350,196,1437,282);break;
 case 'tc04':if(!s.found.pieces){put('tp4_ch1','pieces',1070,280,1170,330);put('tp4_ch2','pieces',1060,360,1250,410);put('tp4_ch3','pieces',1050,430,1340,475)}break;
 case 'tc06':if(!s.locked)put('tp4_gate','gate',690,330,830,600);break;
 case 'tc09':put('tp5_bal_level','balance',290,560,710,763);break;
 case 'tc10':if(s.raised)put('tp5_platform','platform',720,640,1280,900);else put('tp5_bin','bin',510,560,650,760);break;
 case 'tc11':if(!s.found.plug)put('tp5_insert_warm','insert',1560,720,1700,832);break
 }
 for(const k of Object.keys(s.left).filter(onGround)){const {x,y}=s.left[k];put(pic(k),'@'+k,x-65,y-106,x+65,y)}
 return a
}
function drawProp(o){let im=sprite(o.k);if(!im.naturalWidth)return;let [x,y,a,b]=o.box,k=Math.min((a-x)/im.width,(b-y)/im.height);ctx.drawImage(im,(x+a-im.width*k)/2,b-im.height*k,im.width*k,im.height*k)}
function dot(x,y,r,color){ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=color;ctx.fill()}
function shine(x,y,r,col='255,203,100'){let g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba('+col+',.53)');g.addColorStop(1,'rgba('+col+',0)');dot(x,y,r,g)}
function effects(t){
 if(here('tc03')||here('tc06')&&s.water){
 let [x,y,dx,dy]=here('tc03')?[1380,800,s.water?489:192,s.water?-88:-36]:[1780,1125,-413,-567];
 ctx.lineWidth=12;ctx.strokeStyle='#75dcffa8';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+dx,y+dy);ctx.stroke();
 for(let i=0;i<24;i++){let p=(t/1650+i/24)%1;dot(x+dx*p,y+dy*p+3*Math.sin(p*40),3,'#cef4ff')}
 if(!s.water)for(let i=0;i<4;i++)dot(1570,765+70*((i*.25+t/480)%1),5,'#93dfff')
 }
 if(here('tc09')&&s.stones.includes('rack'))for(let i=0;i<9;i++){let x=354+(i%5)*48,y=492+Math.floor(i/5)*47;ctx.fillStyle='#4a3640';ctx.fillRect(x-22,y-21,44,45);dot(x,y,20,'#b19573');ctx.fillStyle='#211c29';ctx.font='23px Nun';ctx.textAlign='center';ctx.fillText(TMSTONE[i],x,y+8)}
 if(here('ts02'))shine(305,587,glimmer>t?125:35+10*Math.sin(t/800));
 if(here('tc06')&&s.water&&!s.locked)shine(415,747,37+10*Math.sin(t/600));
 if(here('tc11')&&!s.found.plug)shine(1620,760,120);
}
// Cache a room-lit cel and an alpha-matched cast shadow per stance.
const litFrames=new Map();
function cel(frame,exterior){
 const key=frame.src+(exterior?':dusk':':cave');
 if(litFrames.has(key))return litFrames.get(key);
 const layer=()=>{const c=document.createElement('canvas');c.width=frame.width;c.height=frame.height;return c};
 const body=layer(),shade=layer(),a=body.getContext('2d'),b=shade.getContext('2d');
 a.drawImage(frame,0,0);
 a.globalCompositeOperation='source-atop';
 const light=a.createLinearGradient(0,0,frame.width*.34,frame.height);
 light.addColorStop(0,exterior?'#ffb05c42':'#ffce9040');
 light.addColorStop(.46,exterior?'#57305329':'#3d35534a');
 light.addColorStop(1,exterior?'#30223c5e':'#17192c6b');
 a.fillStyle=light;a.fillRect(0,0,body.width,body.height);
 b.drawImage(frame,0,0);b.globalCompositeOperation='source-in';b.fillStyle='#161328';b.fillRect(0,0,shade.width,shade.height);
 const pair={body,shade};litFrames.set(key,pair);return pair
}
function suitHeight(y){return clamp(89+.31*(y-400),101,285)}
function drawHero(t,im){
 const d=hero.dir, side=d==='left'||d==='right';
 const phase=walking?walking.phase:0;
 const pose=walking?'walk_'+(side?'R':d==='back'?'B':'F')+'_'+(1+Math.floor(phase+.5)%4):d==='left'?'right':d;
 let frame=sprite(pose);if(!frame.naturalWidth)frame=sprite('front');if(!frame.naturalWidth)return;
 const exterior=!!where().out,{body,shade}=cel(frame,exterior);
 const h=suitHeight(hero.y),w=h*body.width/body.height;
 const stride=walking?Math.sin(Math.PI*phase/2)**2:0;
 ctx.save();ctx.translate(hero.x,hero.y);
 // The long sunset shadow falls toward the foreground, away from the painted sun.
 ctx.save();ctx.globalAlpha=exterior?.30:.17;
 ctx.transform(d==='left'?-1:1,0,exterior?-.55:-.12,exterior?-.22:-.09,0,0);
 ctx.drawImage(shade,-w/2,-h,w,h);ctx.restore();
 ctx.save();ctx.scale(h*.29,h*.066);
 const g=ctx.createRadialGradient(0,0,0,0,0,1);
 g.addColorStop(0,'#100d21b0');g.addColorStop(.57,'#19112766');g.addColorStop(1,'#15122e00');
 dot(0,0,1,g);ctx.restore();
 ctx.scale(d==='left'?-1:1,1);
 // Extend on the passing foot while keeping the supporting boot on the ground.
 const rise=stride*.014*h;
 ctx.drawImage(body,-w/2,-h-rise+1,w,h+rise);ctx.restore();
 for(const poly of masks[s.room]||[])if(hero.y<Math.max(...poly.map(p=>p[1]))){
 ctx.save();ctx.beginPath();for(const p of poly)ctx.lineTo(...p);ctx.closePath();ctx.clip();ctx.drawImage(im,0,0,2000,1125);ctx.restore()}
}
function tick(dt){
 if(!walking)return;
 let remaining=dt;
 // Substeps keep the boots on the path when frames arrive late.
 while(remaining>0&&walking.path.length){
 const to=walking.path[0],d=dist(to,hero);
 if(d<.01){walking.path.shift();continue}
 const dx=(to.x-hero.x)/d,dy=(to.y-hero.y)/d,h=suitHeight(hero.y);
 const perspective=1/Math.hypot(dx,dy*1.55);
 const speed=h*.00154*perspective*clamp((walking.t+95)/175,.55,1)*clamp((dist(hero,walking.end)+28)/80,.42,1);
 const step=Math.min(d,speed*remaining);
 walking.t+=step/speed;remaining-=step/speed;
 walking.phase+=step/(h*.187*perspective);
 hero.dir=Math.abs(dx)>Math.abs(dy)*1.07?dx>0?'right':'left':dy>0?'front':'back';
 hero.x+=dx*step;hero.y+=dy*step;
 if(step>=d)walking.path.shift()
 }
 if(!pan){cx+=(hero.x-cx)*(1-Math.exp(-dt/185));camera()}
 if(!walking.path.length){const f=walking.fn;walking=null;focus=null;f()}
}
// Flag a visible mechanism, never a concealed item or the answer to its puzzle.
function nearby(){
 const rack=s.stones.includes('rack');
 switch(s.room){
 case 'ts10':return !s.shut?['Spiral ramp',1000,710,'pit']:null;
 case 'tc03':return !s.water?['Broken channel',1580,736,'channel3']:null;
 case 'tc04':return !s.found.pieces?['Stone rack',1190,360,'rack']:null;
 case 'tc06':return !s.locked?['Bridge lever',395,820,'lever']:null;
 case 'tc07':return !s.shutter?['Shutter lever',1850,660,'shutter_lever']:null;
 case 'tc09':return s.door?null:has('plug')?['Socket',1480,540,'socket']:!s.measured?['Balance',500,660,'balance']:rack?['Weights',440,515,'weight_rack']:null;
 case 'tc10':return !s.door?['Lift',1000,515,'platform']:null;
 case 'tc11':return has('plug')?['Lift',1000,680,'landing11']:['Holder',1620,785,'holder'];
 case 'tc12':return !s.escaped?['Stairs',1000,550,'stair12']:!s.card?['Locker',1700,560,'locker']:null;
 default:return null
 }
}
let tag,tagKey='';
function showMechanism(){
 const target=nearby();
 if(!target||perch||walking||pan||target[3]===last&&$('acts').childElementCount>0){if(tag)tag.hidden=true;return}
 const [name,x,y,id]=target,key=s.room+id;
 if(key!==tagKey){
  tag?.remove();tagKey=key;
  tag=btn('<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 7 7"/></svg>'+name,()=>{
   const b=where().things[id]||[x-60,y-50,x+60,y+50];
   moveTo(b,()=>inspect(id),name,id)
  },'mechanism');
  tag.setAttribute('aria-label','Examine '+name.toLowerCase());stage.append(tag)
 }
 tag.hidden=false;
 const half=tag.offsetWidth/2+8,left=W/2+(x-cx)*viewW/2000;
 tag.style.left=clamp(left,half,W-half)+'px';
 const close=Math.abs(hero.x-x)*viewW/2000<half+suitHeight(hero.y)*.27*viewH/1125;
 const anchor=close?Math.min(y,hero.y-suitHeight(hero.y)):y;
 tag.style.top=clamp(topY+anchor*viewH/1125-18,110,H-$('routes').offsetHeight-5)+'px';
 tag.classList.toggle('edge',left<0||left>W)
}

let prev=0;
function render(t){
 requestAnimationFrame(render);if(modal.open||t-prev<(walking?15:90))return;
 let dt=Math.min(t-prev,110);prev=t;tick(dt);showMechanism();
 const im=sprite(background());if(!im.naturalWidth)return;
 if(perch)ctx.drawImage(im,im.width*.025,im.height*.04,im.width*.92,im.height*.92,0,0,2000,1125);
 else{ctx.drawImage(im,0,0,2000,1125);effects(t);
 const props=propList();for(let p of props)if(p.box[3]<=hero.y)drawProp(p);
 drawHero(t,im);for(let p of props)if(p.box[3]>hero.y)drawProp(p)}
 for(let i=0;i<34;i++){const x=(i*743+t*.013)%2000,y=1020-((i*173+t*.022)%960);dot(x,y,1.5+i%3,'rgba(255,234,170,'+(.3+.27*Math.sin(t/1250+i))+')')}
 if(focus&&focus.until>t){
 const {x,y,label}=focus;ctx.beginPath();ctx.ellipse(x,y,46,22,0,0,Math.PI*2);ctx.strokeStyle='#ffde8a';ctx.lineWidth=4;ctx.stroke();
 const b=$('bubble');b.hidden=!label;b.textContent=label;b.style.left=clamp(W/2+(x-cx)*viewW/2000,108,W-108)+'px';b.style.top=clamp(topY+y*viewH/1125-16,80,H-30)+'px'
 }else $('bubble').hidden=true
}
function tapped(x,y){
 if(perch)return tell('The sun is almost gone. You can see both paths meet at the spiral ramp.',[['Climb down',descend]]);
 const hit=([a,b,c,d],p=0)=>x>=a-p&&x<=c+p&&y>=b-p&&y<=d+p;
 const choose=(id,b)=>{
 const key=id.split('$')[0],name=key.startsWith('@')?things[key.slice(1)][0]:where().items.find(t=>t[0]===key)?.[1]?.split('|')[0]||'';
 moveTo(b,()=>inspect(key),name,key)};
 for(const o of propList().reverse())if(hit(o.box,22))return choose(o.id,o.box);
 if(here('tc10')&&hit([470,200,1450,910]))return lift();
 if(here('tc09')&&hit([302,440,595,552]))return choose('weight_rack',[355,460,565,548]);
 if(here('tc03')&&hit([1420,650,1820,843]))return choose('channel3',where().things.channel3);
 if(here('tc06')&&hit([213,710,490,1020]))return choose('lever',where().things.lever);
 if(here('ts10')&&hit([615,595,1370,887])&&!safe(x,y))return choose('pit',[630,670,1330,900]);
 if(here('tc12')&&hit([110,550,400,655])&&!s.bar)return inspect('bar');
 if(here('ts02')){
  if(hit([0,30,400,783]))return choose(hit([245,510,344,718])?'sap':'sunpine',[350,690,450,859]);
  if(hit([1090,620,1230,733]))return choose('posts',where().things.posts$2);
  if(hit([1180,0,1980,306]))return tell('Those pines are up on the ridge. The road bends round them.',[['Follow the path',()=>travel('ts01')]]);
  if(hit([728,387,1135,590])&&!safe(x,y))return tell('The hillside drops away here. The stone road winds around it.');
 }
 for(let w of ways())if(hit(w[1])&&w[2]!=='bottom'&&w[2]!=='down')return travel(w[3]);
 for(const [id,b] of Object.entries(where().things))if(hit(b,12)&&!['left_path','right_path','path','road9','grooves9','grooves_c4','road','side_path'].includes(id))return choose(id,b);
 if(safe(x,y)||y>=660||here('ts02')&&y>310){
 const target=nearest({x,y});
 if(dist({x,y},target)>190)return tell('That spot is off the path. Try the flat stones nearby.');
 return moveTo([target.x,target.y,target.x,target.y],()=>{},'','')
 }
 if(where().out&&y<440)return tell('The last light reaches the frost mountains. Night is coming.');
 inspect(where().out?'ground':'walls')
}
canvas.onpointerdown=e=>{pan={start:e.clientX,y:e.clientY,c:cx};canvas.setPointerCapture(e.pointerId)};
canvas.onpointermove=e=>{if(pan&&Math.abs(e.clientX-pan.start)>6){cx=pan.c-(e.clientX-pan.start)*2000/viewW;camera()}};
canvas.onpointercancel=()=>pan=null;
canvas.onpointerup=e=>{if(!pan)return;let p=pan;pan=null;if(Math.hypot(e.clientX-p.start,e.clientY-p.y)>12)return;const b=canvas.getBoundingClientRect();tapped((e.clientX-b.left)*2000/b.width,(e.clientY-b.top)*1125/b.height)};
refresh();scene();tell(s.seen.length===1?'Tap to walk or look closer. Drag to see more. Can you find the Night Hall?':arrival(),[],s.seen.length===1?'Cadet’s log':nameOf(s.room));requestAnimationFrame(render)
