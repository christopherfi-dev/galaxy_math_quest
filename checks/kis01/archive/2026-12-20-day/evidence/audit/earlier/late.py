# Same guest and viewport using the harness in audit.py.
from pathlib import Path
exec(Path('audit.py').read_text().split("visit('jo','01-start')")[0])
visit('jo','12-card',card)
path('Tell me about it','Yes, please','OK')
visit('jo','13-accepted')
hit('Leave')
visit('print','14-found','s.curtain=true')
path('Take a copy','OK')
visit('jo','15-before-radio')
hit('Leave')
rules="\n".join(data.decode().splitlines()[25130:25333])
ev("()=>{"+rules+"""
 const {powerSwap:d,radioCrew:r}=rehearsal.story;
 const submit=(act,state,n)=>{for(const x of String(n))act(state,x);act(state,'send')};
 for(let i=0;i<3;i++){
   submit(GMQSwap.act,d,GMQSwap.current(d).answer);
   if(i<2)GMQSwap.act(d,'next');
 }
 const key=x=>GMQRadio.act(r,x);
 key('mission');
 for(let i of [4,1,3,2,0]){
   key('bot'+i);
   let target=GMQRadio.task(r).answer;
   submit(GMQRadio.act,r,target);
   let extra=r.bots[i].split;
   if(extra)submit(GMQRadio.act,r,target-extra.light);
   key('crew')
 }
 key('taps');
 if(!d.done||r.reply!=='taps')throw Error('fixture');
}""")
visit('jo','16-late')
path('Earth answered!','Back','More questions','Why two taps?','Back','Leave')
state="""()=>{let s=rehearsal.story;return [s.gift,s.seenPhoto,s.taken.copy,s.radioCrew.reply,s.knowsKnock,s.newPhoto||false]}"""
before=ev(state)
print('Before reload',before)
p.context.set_offline(False)
p.reload(timeout=90000)
p.context.set_offline(True)
print('After reload',ev(state))
assert before==ev(state)
visit('jo','17-reload')
path('Earth answered!','Back','More questions','How do I fly mine?','What do the lights do?','Back','Leave')
print('Errors',errors)
b.close()
pw.stop()
server.shutdown()
