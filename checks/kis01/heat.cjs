// Local check for KIS 02. Run node heat.cjs path/to/index.html with Playwright and Chromium.
// Direct task starts, synthetic progress, all external requests blocked. No class sessions.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
const src = path.resolve(process.argv[2] || 'docs/next/index.html');
const url = 'http://localhost/docs/next/index.html';
(async () => {
  const browser = await chromium.launch({executablePath: process.env.CHROMIUM || '/usr/bin/chromium'});
  try {
    for (const [width, height] of [[820,600],[390,760],[1180,820]]) {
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
      if(width===390)await p.evaluate(()=>{S.spec={cnt:[8,3,7,5],pos:[[1,44,42]],h:[0,0,0,0],pair:[2,1],phase:1}});
      await start('species');
      assert.equal(await p.locator('#stageview .spkey svg').count(),0);
      assert.equal(await p.locator('#stageview .spkey span').count(),4);
      assert.equal(await p.locator('#pic [data-t]').count(),32);
      if (process.env.KIS_SCREENS) await p.screenshot({path:path.join(process.env.KIS_SCREENS,'heat-'+width+'-'+ 'start'+'.png')});
      await check(); assert.match(await msg(),/square above/);
      const counts=await p.evaluate(()=>S.spec.cnt);
      assert.deepEqual(await p.evaluate(()=>[...document.querySelectorAll('#stageview .spkey span')].map(x=>x.querySelectorAll('i').length)),counts);
      if (process.env.KIS_SCREENS) await p.screenshot({path:path.join(process.env.KIS_SCREENS,'heat-'+width+'-'+ 'graph'+'.png')});
      for (let i=0;i<4;i++) await p.tap('#pic [data-t="b:'+i+','+counts[i]+'"]');
      assert.deepEqual(await p.evaluate(()=>S.spec.h),counts);
      await check();
      if(width===1180){
        await p.tap('[data-q1="'+((counts.indexOf(Math.max(...counts))+1)%4)+'"]');
        assert.match(await msg(), /tallest bar/);
      }
      await p.tap('[data-q1="'+counts.indexOf(Math.max(...counts))+'"]');
      const [a,b]=await p.evaluate(()=>S.spec.pair);
      await p.tap('#leave'); await start('species');
      if(width===390)assert.deepEqual([a,b],[2,1]);
      if (process.env.KIS_SCREENS) await p.screenshot({path:path.join(process.env.KIS_SCREENS,'heat-'+width+'-'+ 'compare'+'.png')});
      if(width===1180){
        const input=p.locator('#ans');
        await input.fill('2x'); await input.press('Enter');assert.match(await msg(),/one digit/);
        await input.fill('0');await input.press('Enter'); assert.match(await msg(),/squares stick up/);
        await input.fill(String(counts[a]-counts[b])); await input.press('Enter');
        assert.equal(await p.evaluate(()=>S.log.find(e=>e.what==='Heat Scan').misses),2);
        assert.equal(await p.locator('.spkey.cooled').count(),1);
      } else {await p.tap('#ans'); await key(counts[a]-counts[b]); await key('ok');}
      await passed('species'); console.log('PASS empty graph, four touch bars, most, difference');
      assert.deepEqual(errors,[]);await context.close();
    }
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
