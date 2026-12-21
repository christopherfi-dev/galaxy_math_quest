"""Read actual desk speech before playback. Use a synthetic old mat and no pupil data."""
from pathlib import Path
from shutil import which
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[2]
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=which("chromium"))
    p=browser.new_page(viewport={"width":390,"height":844},offline=True)
    p.set_content('<dialog open id="closeLook"><p id="msg"></p><div id="actions"></div><button class="return">Back to the room</button></dialog>')
    for f in ["connected/close.css","shield/repair/repair.css","shield/grid/grid.css","shield/asteroids/field.css"]:
        p.add_style_tag(content=(root/f).read_text())
    p.add_script_tag(content="""
      const s={shipMat:{seen:true,total:35,digits:'4',tool:'My group',groups:[4,0,0,0,0]}},
        roomArt={dockShip:''},$=id=>document.getElementById(id),modal=$('closeLook'),
        many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''),save=()=>writes++,
        path=()=>'',circle=()=>'',ink='',blue='',red='',leave=[],present=f=>f();
      let writes=0,spoken='',choices;
      function say(t,opts){$('msg').textContent=t;$('actions').replaceChildren();choices=opts}
      speechSynthesis.speak=u=>{spoken=u.text};
    """)
    for f in ["connected/mat-model","connected/mat","shield/grid/model","shield/grid/ship",
              "shield/grid/desk","shield/repair/model","shield/repair/shuttle","shield/repair/desk",
              "shield/asteroids/model","shield/asteroids/sky","shield/asteroids/desk","connected/shield"]:
        p.add_script_tag(content=(root/(f+".js")).read_text())
    p.evaluate("openMat()")
    for w,h in [(390,844),(375,667),(1024,768),(768,1024),(320,568)]:
        p.set_viewport_size({"width":w,"height":h})
        overflow,smallest=p.evaluate("""[
          modal.scrollHeight-modal.clientHeight,
          Math.min(...[...document.querySelectorAll('button')].map(b=>Math.min(b.offsetWidth,b.offsetHeight)))
        ]""")
        print("Mat edit",w,h,"vertical scroll px",overflow,"smallest button edge",smallest)
        assert smallest>=44 and (w==320 or overflow<=1)
    p.set_viewport_size({"width":390,"height":844})
    evidence=p.evaluate("""()=>{
      const check=(ok,msg)=>{if(!ok)throw Error(msg)},q=sel=>document.querySelector(sel),
        hit=text=>[...document.querySelectorAll('button')].find(b=>b.textContent===text).click(),
        read=()=>{q('.sr-voice').click();return spoken},log=[];
      openMat();
      check(mat.tool==='Set group size'&&mat.groups[0]===4,'old tool');
      hit('Clear');hit('0');
      check(q('.matNote').textContent.includes('above 0'),'zero');
      hit('Clear');hit('6');
      const tap=()=>q('.slice').dispatchEvent(new MouseEvent('click',{bubbles:true}));
      tap();check(mat.groups[0]===6,'replace');
      const prior=JSON.stringify([mat,writes]);
      for(const label of ['Help','Start over']){
        hit(label);check(q('.matSky').inert,'active ring');tap();
        if(label==='Help'){
          hit('Give one to each');
          check(q('.miniShare div:nth-child(3)').getAttribute('aria-label')==='Ship 2 has 1 token','single token');
          hit('Give one to each');hit('Back to my shield');
        }else hit('Keep my work');
        check(prior===JSON.stringify([mat,writes])&&!q('.matSky').inert,'unexpected save');
      }
      hit('Clear');hit('7');
      for(let i=0;i<5;i++)q('[data-index="'+i+'"]').dispatchEvent(new MouseEvent('click'));
      hit('Check');
      check(mat.done&&getComputedStyle(q('.slice path')).fill==='rgb(19, 82, 79)','green');
      log.push(q('.matSide').innerText);
      Object.assign(drills.battle,{step:2,review:true});inspectShield('battle');
      check($('msg').textContent.includes('stopped wave 2'),'held');
      Object.assign(drills.grid,{step:3});inspectShield('grid');
      check(choices[0][0]==='Cargo ship practice'&&choices[1][0]==='See my first plan','practice');
      const desk=document.createElement('section'),opts={write(){},leave(){}};
      $('actions').append(desk);
      for(const job of [0,1]){
        const g=BackupGrid.fresh(job);g.step=2;mountGrid(desk,g,opts);
        const text=read();log.push(text);
        check(!text.includes('gold')&&text.includes(job?'Before, 6 cells. Backup, 8 cells':'Before, 3 cells. Backup, 4 cells'),'gain');
        check(desk.querySelectorAll('.eg-row[role=img]').length===2,'row semantics');
        hit('Help');check(read().includes('gold'),'help cue');
      }
      const g=BackupGrid.restore({job:1,step:1,method:'tap',moves:[0,1,0,1,0],digits:'5'});
      mountGrid(desk,g,opts);check(read().includes('1 gold cell left'),'one gold');
      desk.querySelectorAll('button.eg-row')[1].click();hit('Check plan');log.push(g.notice);
      check(g.notice.includes('as many times'),'9, 9, 6');
      check(BackupGrid.restore({...g,notice:'One row has more. Undo a move and try again.'}).notice===g.notice,'legacy notice');
      hit('Help');check(read().includes('Undo'),'empty D');
      hit('Back to grid');hit('Enter a number');
      check(read().includes('5 cells in each working row')&&read().includes('other plan'),'grid draft');
      const r=ShuttleRepair.fresh();mountRepair(desk,r,opts);
      q('[data-sector="2"]').dispatchEvent(new MouseEvent('click'));
      q('[data-sector="0"]').dispatchEvent(new MouseEvent('click'));
      check(read().includes('Upper right section, 14 units. You chose this section.'),'position');
      Object.assign(r,{phase:'share',levels:[12,12,12,12,12],reserve:35,from:null,method:'tap',groups:[1,2,0,0,0],digits:'6'});
      mountRepair(desk,r,opts);log.push(read());
      check(spoken.includes('32 repair units')&&spoken.includes('Right section, 12 units, plus 2'),'repair groups');
      hit('Enter a number');check(read().includes('6 units to add to each section'),'repair draft');
      hit('Clear');hit('7');hit('Send energy');hit('Test shield');
      check(read().includes('5 times 19 equals 95'),'equation');
      mountAsteroids(desk,AsteroidField.restore({digits:'1'}),opts);
      check(read().includes('4 rows of 3 rocks')&&!spoken.includes('12'),'rock count');
      mountAsteroids(desk,AsteroidField.restore({step:3,rows:1,width:1}),opts);log.push(read());
      check(spoken.includes('3 rows of 10 rocks')&&spoken.includes('1 row of 1 cell. Your plan uses 1 cell.')&&q('.af-total').textContent.endsWith('1 cell'),'shape');
      mountAsteroids(desk,AsteroidField.restore({step:4}),opts);
      check(read().includes('6 rows of 5 into 3 rows of 10'),'recap');
      return log;
    }""")
    print(*evidence,sep="\n")
    print("PASS old mat, panels, green ring, return choices, speech, competing drafts and uneven rows")
    browser.close()
