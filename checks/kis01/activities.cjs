const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
(async()=>{
const src=path.resolve(process.argv[2]||'docs/next/index.html'), name=path.basename(src,'.html'),root=process.env.KIS_SCREENS;
const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium'});try{
const opts={hasTouch:true,offline:true,serviceWorkers:'block'}, c=await b.newContext(opts);
const url='http://localhost/docs/next/index.html';await c.route('**/*',r=>r.request().url()===url?r.fulfill({path:src,contentType:'text/html'}):r.abort());
for(const [width,height] of [[1024,660],[820,600],[390,760]]){
 const p=await c.newPage();await p.setViewportSize({width,height});p.on('pageerror',e=>console.error('Page error',e.message));p.setDefaultTimeout(3000);
 await p.addInitScript(()=>{window.GMQ_NO_CARDPOP=true;window.GMQ_NO_PV=true;localStorage.clear();sessionStorage.clear();for(const key of ['cards','hazards','flyin','real','rats'])localStorage.setItem('gmq-'+key,'off')});
 await p.goto(url,{waitUntil:'domcontentloaded'});await p.evaluate(()=>{skipIntro()});await p.waitForTimeout(300);
 const key=x=>p.locator('#padkeys [data-k="'+x+'"]').tap(),shot=async id=>{if(root)await p.screenshot({path:path.join(root,name+'-'+width+'-'+id+'.png')})};
 console.log(width);
 for(const id of (process.argv.slice(3).length?process.argv.slice(3):['battle','grid','calib','mat','core','species','starmap','star2','drones','racks','target','fuel','hop','cargo','board','alloc','blocks','send'])){
 await p.evaluate(id=>{closeToy();S.seed=1;const t=TASKS.find(t=>t[0]===({mat:'calib',star2:'starmap',send:'blocks'}[id]||id));S.room=OBJ[t[4]].room;P.x=S.x=objTiles(t[4])[0][0];P.y=S.y=objTiles(t[4])[0][1]+1;snap=true;
 const jobs={target:()=>olStart('target'),battle:startBattle,grid:startGrid,calib:()=>olStart('calib'),mat:()=>{S.calibSaw=true;olStart('calib')},core:startCore,species:startSpecies,starmap:()=>olStart('starmap'),star2:()=>{S.sm={k:Array.from({length:24},(_,i)=>i%4),path:olPath(olSky())};olStart('starmap')},drones:startDrones,racks:startRacks,fuel:startFuel,hop:startHop,cargo:startCargo,board:startBoard,alloc:()=>olStart('alloc'),blocks:startBlocks,send:()=>{startBlocks();S.emp.step='send';empShow()}};
 jobs[id]();},id);
 await p.waitForTimeout(140);
 const info=await p.evaluate(()=>{let t=$('toy');const box=e=>e.getBoundingClientRect(),tr=box(t);return {scroll:t.scrollTop,above:Math.round(box(t.querySelector('.q,.story')||t).top-tr.top),below:Math.round(box($('try')||$('leave')).bottom-tr.bottom),overflow:t.scrollHeight-t.clientHeight,horizontal:t.scrollWidth-t.clientWidth,task:[Math.round(tr.width),Math.round(tr.height)]}});
 console.log(id,JSON.stringify(info));await shot(id);
 if(id==='racks'){
 for(const c of [[3,5,6,8,4],[4,5,6,8,3]]){
 await p.evaluate(c=>{closeToy();delete S.done.racks;startRacks();widget.c.splice(0,5,...c);document.querySelector('[data-r="2"]').dispatchEvent(new MouseEvent('click',{bubbles:true}));},c);
 const check=async()=>{await p.tap('#try'); const v=await p.locator('#msg').textContent(); if(/red|gold|green|white|blue/.test(v))throw Error(v);console.log('feedback',v)};
 const tap=i=>p.tap('[data-r="'+i+'"]');
 await check();await tap(2);await check();for(let i=0;i<5;i++)if(c[i]%2)await tap(i);
 await p.tap('#try');if(!await p.evaluate(()=>!!S.done.racks))throw Error('Ammo Count incomplete');
 }
 }
 if(id==='core'){const nums=await p.evaluate(()=>S.gemCount);await key(nums[0]);console.log('focus',await p.evaluate(()=>[document.activeElement.id,PAD.target.id]));for(const n of nums.slice(1))await key(n);await key('ok');if(!await p.evaluate(()=>!!S.done.core))throw Error('Engine Core incomplete');}
 if(id==='species'){
 const d=await p.evaluate(()=>{S.spec.cnt.forEach((n,i)=>document.querySelector('[data-t="b:'+i+','+n+'"]').dispatchEvent(new MouseEvent('click',{bubbles:true})));$('try').click();const c=S.spec.cnt;document.querySelector('[data-q1="'+c.indexOf(Math.max(...c))+'"]').click();return c[S.spec.pair[0]]-c[S.spec.pair[1]]});
 await p.tap('#ans');await key(d);await shot('species2');await key('ok');if(!await p.evaluate(()=>!!S.done.species))throw Error('Graph difference incomplete');}
 }
 await p.close();
}
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
