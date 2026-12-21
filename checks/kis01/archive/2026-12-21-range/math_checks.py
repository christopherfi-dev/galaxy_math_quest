"""Probe actual Shield modules without a save or a draw. Speech is captured before playback."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import shutil
here=Path(__file__).resolve().parent
kis=here.parents[1]
guest=(here/'KIS-Cadet.html').read_text()
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=shutil.which('chromium'))
    p=b.new_page(offline=True,viewport={'width':390,'height':844},has_touch=True)
    p.set_default_timeout(4700)
    p.set_content('<body style="background:#10243d;color:white;font:bold 18px system-ui"><main></main></body>')
    for f in ['connected/chance-lesson.js','shield/grid/model.js','shield/grid/ship.js','shield/grid/desk.js']:
        script=(kis/f).read_text()
        assert script in guest
        p.add_script_tag(content=script)
    p.add_style_tag(content=(kis/'connected/chance-lesson.css').read_text())
    for num,den,correct in [(0,0,False),(1,4,False),(1,5,True),(2,10,True),(4,20,True)]:
        p.evaluate("""()=>{
          window.earned=0;
          mountChanceLesson(document.querySelector('main'),[2,4,2,2],()=>window.earned++,()=>{});
        }""")
        def enter(n):
            for digit in str(n):p.tap('[data-key="'+digit+'"]')
        enter(num);enter(den);p.tap('[data-action=check]')
        shown=p.locator('.chance-lesson').get_attribute('data-step')=='example'
        print(num,den,shown,p.locator('.chance-feedback').inner_text())
        assert shown==correct and not p.evaluate('earned')
        if not correct:continue
        assert '2 out of 10' in p.locator('.chance-equation').inner_text() and '20%' in p.locator('.chance-equation').inner_text()
        if num==1:
            assert '1 out of 5' in p.locator('.chance-story').inner_text()
            p.screenshot(path=here/'equivalent.jpg',quality=88)
        p.tap('[data-action=turn]');enter(20);p.tap('[data-action=check]')
        assert not p.evaluate('earned')
        enter(40);p.tap('[data-action=check]');assert p.evaluate('earned')==1
    for job in [0,1]:
        p.evaluate("""job=>{
          const m=BackupGrid.fresh(job);m.step=2;
          speechSynthesis.speak=utterance=>{window.spoken=utterance.text};
          mountGrid(document.querySelector('main'),m,{write(){}});
        }""",job)
        p.tap('.sr-voice')
        speech=p.evaluate('spoken')
        print('Dial',job,speech.strip())
        assert 'gold' not in speech and 'Before, ' in speech and 'Backup, ' in speech
        assert ('Before, 6 cells. Backup, 8 cells' if job else 'Before, 3 cells. Backup, 4 cells') in speech
    print('PASS equivalent fractions, percent still required, both read-aloud comparisons')
    b.close()
