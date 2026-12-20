from pathlib import Path
exec(Path('audit.py').read_text().split("def screen(")[0])
def screen(name=''):
 global centres
 p.wait_for_function('document.querySelector("#roomReading").open')
 message,boxes=ev("""()=>{let d=document.querySelector('#roomReading');return [d.innerText,[...d.querySelectorAll('button')].filter(e=>e.offsetWidth).map(e=>{let r=e.getBoundingClientRect();return [e.innerText, r.x,r.y,r.right,r.bottom,e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))]})]}""")
 print(name,message.replace('\n',' | '),boxes)
 if name:p.screenshot(path=name+'.png')
 centres={t:((x+r)/2,(y+h)/2) for t,x,y,r,h,hit in boxes if hit and x>=0 and y>=0 and r<=320 and h<=568}
def hit(text,name=''):
 print('Tap',text)
 if text in centres:p.touchscreen.tap(*centres[text])
 else:info.get_by_text(text,exact=True).tap()
 if text not in ['Leave','OK','Maybe later']:screen(name)
def path(*items):
 for i in items:hit(i)
def visit(id,name='',fixture=''):
 print('Visit',id,fixture)
 ev("""([id,synthetic])=>{let {story:s,engine:e,world:w}=rehearsal;let room=id==='bea'?'ks_mess':'ks_dock';let m=w.rooms[room].spots.find(m=>m.id===id);s.room=room.slice(3);w.state.room=room;eval(synthetic);e.place(room,...m.stand,m.face);e.tapSpot(id)}""",[id,fixture])
 screen(name)
card="s.taken.keepsake=true;s.handed.push({room:'dock',at:'jo',thing:'keepsake'})"
visit('jo','a-both',"s.radioCrew.reply='voice';s.seenPhoto=true")
hit('Leave')
visit('jo','b-card',card)
path('Tell me about it','Keep it, Jo','OK')
visit('jo','c-kept')
path('Earth answered!','Back','Tell me about it','Yes, please','OK')
visit('jo','d-gift')
path('More questions','Why two taps?','Back','Leave')
visit('bea','e-Bea')
hit('The old photo')
hit('Can I take your picture?','f-invite')
hit('Maybe later')
visit('bea')
path('The old photo','Can I take your picture?')
hit('Take a photo','g-timer')
hit('Leave')
visit('jo','h-after')
path('The old photo','Who took the picture?','OK')
ev("""()=>{const s=rehearsal.story;s.radioCrew.reply='';s.seenPhoto=true;s.newPhoto=false;s.knowsKnock=false;s.taken.copy=false;}""")
visit('jo','i-before-taps')
hit('Leave')
exec(Path('late.py').read_text().split('rules=',1)[0][:0]+'rules='+Path('late.py').read_text().split('rules=',1)[1])
