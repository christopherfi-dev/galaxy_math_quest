from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as p,p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']) as browser:
 page=browser.new_page(offline=True,viewport={'width':390,'height':615},reduced_motion='reduce')
 page.set_content(Path('test.html').read_text())
 print(page.evaluate('''() => {
   let passed=0;
   const press=q=>section.querySelector(q).click();
   const field=q=>press('[data-field="'+q+'"]')
   const digits=value=>[...String(value)].forEach(d=>press('[data-key="'+d+'"]'))
   const check=()=>press('[data-action="check"]')
   const cards=()=>[...section.querySelectorAll('[data-token]')].map(el=>el.dataset.token)
   const counts=()=>['red','green','blue','gold'].map(k=>cards().filter(c=>c===k).length)
   for(let r=1;r<=2;r++)for(let g=1;g<=10-r;g++)for(let b=0;b<=10-r-g;b++){
     const arr=[r,10-r-g-b,b,g]
     start(arr)
     const before=cards()
     if(String(counts())!==String(arr))throw Error('before '+arr)
     field('total'); digits(10); field('gold'); digits(g); check()
     if(String(cards())!==String(before))throw Error('early flip '+arr)
     if(outcomes.length)throw Error('early callback')
     const equation=section.querySelector('.chance-equation').textContent
     if(equation!==g+' out of 10 = '+g*10+'%')throw Error('wrong example '+equation)
     press('[data-action="turn"]')
     if(String(cards())!==String(before.map(c=>c==='red'?'gold':c)))throw Error('slots '+arr)
     if(section.querySelector('.chance-equation').textContent!=='Before '+equation)throw Error('wrong reference')
     digits(g+r); check()
     if(outcomes.length)throw Error('count accepted as percent')
     digits((g+r)*10); check(); check()
     if(String(outcomes)!=='success')throw Error('no success '+arr)
     passed++
   }
   return {passed}
 }'''))
