import review as r
r.start('tally')
t,e=r.t,r.e
for i in range(4):
 if not t.locator('#saynext').is_visible():break
 t.locator('#saynext').tap()
 t.wait_for_timeout(300)
e('''window.bea=()=>{
function save(s){window.mug=s;tSay("Bea: “I’ll put it on your mug.”")}
function pick(){tSay("Bea: “Which picture would you like?”",["Rocket","Fish","Sun","Not now"].map((s,i)=>[s,i===3?()=>{}:()=>save(s),0]))}
function who(){tSay("Bea: “The one with the star is Jo’s. She had it when she was your age.”",[["Choose a picture",pick,0],["Goodbye",()=>{},0]])}
tSay("Bea: “This mug is yours. Want a picture on it?”",[["Choose a picture",pick,0],["Whose mugs are those?",who,0],["Not now",()=>{},0]])}''')
for w,h in [(1024,768),(768,1024)]:
 t.set_viewport_size(dict(width=w,height=h))
 e("bea()")
 t.wait_for_timeout(800)
 def shot(tag):
  t.screenshot(path=f'bea{w}-{tag}.png')
  print(w,tag,e("""[...document.querySelectorAll('.log,#toy,[data-tb]')].map(i=>[i.innerText.slice(0,30), ...['x','y','width','height'].map(k=>Math.round(i.getBoundingClientRect()[k]))])"""))
 shot('1')
 for i,sel in enumerate([1,0,1]):
  t.locator('[data-tb="%s"]'%sel).tap(timeout=4000)
  t.wait_for_timeout(550)
  shot(i+2)
 assert e("window.mug")=='Fish'
 e("window.mug=null")
r.b.close()
