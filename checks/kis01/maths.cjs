// Local check for KIS 02. Run node maths.cjs path/to/index.html with Playwright and Chromium.
// Direct task starts, synthetic progress, all external requests blocked. No class sessions.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
const src = path.resolve(process.argv[2] || 'docs/next/index.html');
const url = 'http://localhost/docs/next/index.html';
(async () => {
  const browser = await chromium.launch({executablePath: process.env.CHROMIUM || '/usr/bin/chromium'});
  try {
    for (const [width, height] of [[820,600],[390,760]]) {
      const context = await browser.newContext({ viewport: { width, height }, hasTouch: true, offline: true, serviceWorkers: 'block' });
      await context.route('**/*', r => r.request().url() === url ? r.fulfill({path: src, contentType:'text/html'}) : r.abort());
      const p = await context.newPage(), errors = [];
      p.on('pageerror', e => errors.push(String(e)));
      p.setDefaultTimeout(4000);
      await p.addInitScript(() => {
        window.GMQ_NO_CARDPOP = window.GMQ_NO_PV = true;
        for (const k of ['cards','hazards','flyin','real','rats']) localStorage.setItem('gmq-'+k, 'off');
      });
      await p.goto(url);
      await p.evaluate(() => skipIntro());
      const start = async (id, seed=1) => {
        await p.evaluate(([id, seed]) => {
          closeToy(); S.seed = seed;
          S.room = OBJ[TASKS.find(t => t[0] === id)[4]].room;
          const jobs = {core:startCore, species:startSpecies, blocks:startBlocks, hop:startHop, fuel:startFuel,
            calib:()=>{ S.calibSaw=true; olStart('calib'); }, alloc:()=>olStart('alloc')};
          jobs[id]();
        }, [id,seed]);
        await p.waitForTimeout(120);
      };
      const check = () => p.tap('#try'), msg = () => p.textContent('#msg');
      const answer = async n => { await p.fill('#ans',String(n)); await check(); };
      const passed = async id => assert(await p.evaluate(id=>!!S.done[id], id), id);
      const key = n => p.tap('#padkeys [data-k="'+n+'"]');
      const canvasTap = async point => {const r=await p.evaluate(() => {window.scrollTo(0,0); const a=cv.getBoundingClientRect(); return [a.left,a.top];});await p.touchscreen.tap(r[0]+point[0],r[1]+point[1]);};
      console.log(width,height);
      await start('core');
      const nums = await p.evaluate(()=>S.gemCount);
      assert.equal(await p.textContent('#leave'),'Leave');
      await key(nums[0]); await p.tap('#leave'); await start('core');
      assert.equal(await p.inputValue('#g0'),String(nums[0]));
      for (const n of nums.slice(1)) await key(n);
      await key('ok'); await passed('core'); console.log('PASS retained plug order and keypad');

      await start('species');
      assert.equal(await p.locator('#stageview .spkey svg').count(),0);
      assert.equal(await p.locator('#stageview .spkey span').count(),4);
      assert.equal(await p.locator('#pic [data-t]').count(),32);
      await check(); assert.match(await msg(),/square above/);
      const counts=await p.evaluate(()=>S.spec.cnt);
      for (let i=0;i<4;i++) await p.tap('#pic [data-t="b:'+i+','+counts[i]+'"]');
      assert.deepEqual(await p.evaluate(()=>S.spec.h),counts);
      await check();await p.tap('[data-q1="'+counts.indexOf(Math.max(...counts))+'"]');
      const [a,b]=await p.evaluate(()=>S.spec.pair);
      await p.tap('#ans'); await key(counts[a]-counts[b]); await key('ok');
      await passed('species'); console.log('PASS empty graph, four touch bars, most, difference');

      await start('fuel',width===820?1:300);
      const F=await p.evaluate(()=>S.fuelP);
      assert.match(await p.textContent('.fueldays:has(input[data-k="m"])'),new RegExp('Before refuelling.*After adding '+F.r));
      const ff=(k,i,n)=>p.fill('.fueldays input[data-k="'+k+'"][data-i="'+i+'"]',String(n));
      for(const [k,v] of [['r',F.R1],['m',F.R2]])for(let i=0;i<v.length;i++)await ff(k,i,v[i]);
      await ff('m',0,F.R2[1]); await check(); assert.match(await msg(),/when you reached the moon/);
      await ff('m',0,F.R2[0]); await p.tap(F.best==='moon'?'#wm':'#wr'); await check();await passed('fuel');
      console.log('PASS moon arrival, actual refill of',F.r,'and safe choice');
      await p.waitForTimeout(1600);
      await start('hop');
      await check();assert.match(await msg(),/Start at the station/); assert.doesNotMatch(await msg(),/Tap where/);
      const R=await p.evaluate(()=>S.hopR);
      await p.evaluate(()=>document.querySelectorAll('.hopdays input').forEach(e=>{e.value=S.hopR.pts[+e.dataset.d+1][+e.dataset.k]; e.dispatchEvent(new Event('input'));}));
      await check();assert.match(await msg(),/Now tap the chart/);
      await p.tap('#pic [data-t="c:'+R.end.join(',')+'"]');await check(); await passed('hop');
      console.log('PASS day entries require a mark, final tap alone valid');
      await p.waitForTimeout(1600);

      await start('calib');
      assert(await p.locator('label[for="ans"]').isVisible());
      const share=await p.evaluate(()=>S.tok/5);
      await answer(share); assert.match(await msg(),/pile/);
      const tokenPoint = await p.evaluate(()=>{const g=widget.geo;return [g.ccx+Math.sin(Math.PI/5)*g.R*.6,g.ccy-Math.cos(Math.PI/5)*g.R*.6];});
      await canvasTap(tokenPoint);assert.equal(await p.evaluate(()=>widget.put[0]),1);await p.tap('#oltake');await canvasTap(tokenPoint);assert.equal(await p.evaluate(()=>widget.put[0]),0);
      await p.tap('#olput'); await p.fill('#ans','');
      await p.evaluate(()=>{for(let n=0;n<S.tok;n++)widget.tapMat(n%5);});
      await check();assert.match(await msg(),/Type how many/);await answer(share);await passed('calib');
      console.log('PASS calibration placement and typed share both required');
      await start('alloc');
      const control=async (where,i,k) => canvasTap(await p.evaluate(([where,i,k]) => {
        const g=widget.geoB, b=g.bins[i];
        if(where==='name')return [b.x+b.w/2,b.y+b.hh/2];
        const c=where==='pile'?g.tcols[k]:b.cols[k]; return [c.x+c.w/2,c.y+c.h*.75];
      },[where,i,k]));
      await control('pile',0,1);assert.match(await p.textContent('#olsaid'),/First open a bin/);
      await control('name',0);await control('pile',0,1);assert.equal(await p.evaluate(()=>S.olBins[0][1]),1);
      await control('return',0,1);assert.equal(await p.evaluate(()=>S.olBins[0][1]),0);
      assert.doesNotMatch(await p.innerText('#toy'),/ten hundreds|ten 100|10 blocks of 100/i);
      assert.equal(await p.textContent('#hxshow'),'Show me');
      console.log('PASS allocation bin, pile, return and optional help');

      await start('blocks');
      const block=(which,k)=>p.locator('#pic [data-'+which+'="'+k+'"]').first().tap();
      for(let round=1;round<=2;round++){
        const E=await p.evaluate(()=>S.emp);
        assert.equal(E.r,round);assert.equal(E.step,'read');
        assert.equal(await p.locator('#pic [stroke-dasharray],#pic [data-s],#pic [data-b]').count(),0);
        const {h,t,o}=E.store;
        if(h)assert.match(await p.textContent('#pic'),/100 each/);
        if(t)assert.match(await p.textContent('#pic'),/10 each/);
        if(o)assert.match(await p.textContent('#pic'),/1 each/);
        await answer(h+t+o); assert.match(await msg(),/how many blocks/);
        await answer(h*100+t*10+o);
        assert.match(await p.textContent('#pic'), new RegExp('bin .*needs '+E.need+' units'));
        await p.tap('#brk'); await block('s',round===1?'t':'h');
        const units=[Math.floor(E.need/100),Math.floor(E.need/10)%10,E.need%10];
        for(let k=0;k<3;k++)for(let n=0;n<units[k];n++)await block('s','hto'[k]);
        await check(); await p.waitForTimeout(1400);
      }
      await passed('blocks');console.log('PASS both readings, piece count cue, exchange, delivery');
      assert.deepEqual(errors,[]);await context.close();
    }
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
