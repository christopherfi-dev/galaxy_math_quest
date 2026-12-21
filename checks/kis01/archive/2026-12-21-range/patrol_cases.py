"""Stress the shipped range modules with synthetic save states. No browser account."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import shutil
here=Path(__file__).resolve().parent
game=(here/'KIS-Cadet.html').read_text()
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=shutil.which('chromium'))
    p=b.new_page(offline=True,reduced_motion='reduce')
    p.set_content('<section></section>')
    for name in ['discoveries/lock','weapons/lock/range','weapons/lock/patrol']:
        js=(here.parents[1]/(name+'.js')).read_text()
        assert js in game
        p.add_script_tag(content=js)
    print(p.evaluate("""()=>{
      const root=document.querySelector('section'), q=s=>root.querySelector(s);
      const ok=(x,msg)=>{if(!x)throw Error(msg)};
      const open=grid=>mountRange(root,grid,{leave(){},write(){}});
      let tally=[0,0,0,0,0,0];
      for(let trial=0;trial<100;trial++){
        const v=makeLock(),nums=JSON.stringify(v.nums);
        v.lit=v.nums.flatMap((_,i)=>i%4===trial%4?[i]:[]);
        const keep=v.lit.filter(i=>v.nums[i]%2);
        open(v);
        ok(q('.pause').innerText==='Move targets','respect reduced motion');
        ok(JSON.stringify(keep)===JSON.stringify(v.lit),'prior hits');
        ok(new Set(v.groups.flat()).size===36,'missing index');
        const groups=JSON.stringify(v.groups);
        for(let i=0;i<6;i++){
          open(v);ok(v.round===i&&!v.open,'practice skip');
          const buttons=[...root.querySelectorAll('.space button')];
          ok(buttons.length===6,'group size');
          const odd=buttons.filter(b=>Number(b.textContent)%2);
          if(!odd.length)tally[i]++;
          for(const button of odd)button.click();
          q('.gold').click();
          ok(!v.mistake,'correct rejected');
        }
        ok(v.open&&v.lit.length===16&&!v.tested&&JSON.stringify(v.groups)===groups,'unlock');
        q('.gold').click();ok(v.tested&&nums===JSON.stringify(v.nums),'saved numbers');
        if(trial===0){
          q('.again').click();ok(v.practice&&!v.practice.open&&v.tested,'start replay');
          for(let i=0;i<6;i++){
            open(v);
            ok(q('.gold').innerText==='Fire again'&&q('.again').innerText==='Resume practice','original cannons available');
            q('.again').click();ok(v.practice.round===i,'resume saved practice');
            for(const b of root.querySelectorAll('.space button'))if(Number(b.textContent)%2)b.click();
            q('.gold').click();
          }
          ok(q('.reply').innerText.includes('still here'),'no new award');
          ok(v.tested&&!v.practice&&v.passed&&v.open&&nums===JSON.stringify(v.nums),'preserve unlock and stars');
        }
        for(const tested of [false,true]){
          const earlier={nums:v.nums,lit:v.lit,open:true,tested};
          open(earlier);
          ok(q('.again').innerText==='Try moving targets'&&q('header span').innerText==='Unlocked','legacy invitation');
          ok(!earlier.groups&&q('.gold').textContent===(tested?'Fire again':'Test cannons'),'completed legacy save');
        }
      }
      ok(!tally[0]&&tally.reduce((a,b)=>a+b)===100,'all even distribution');
      return {trials:100,groupWithNoShot:tally};
    }"""))
    print('PASS old selections, old completions, 600 groups and 100 tests with reloads')
    b.close()
