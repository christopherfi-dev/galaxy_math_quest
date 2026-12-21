"""Self-review the Power panels with the guest's dialog CSS, synthetic data and a speech stub."""
from pathlib import Path
from shutil import which
from playwright.sync_api import sync_playwright

base=Path(__file__).resolve().parents[2]
power=base/'power'
css='\n'.join((base/f).read_text() for f in ['power/air/bay.css','power/swap/swap.css','power/schematic.css','connected/close.css'])
js='\n'.join((power/f).read_text() for f in ['wires.js','schematic.js','swap/model.js','swap/crew.js','swap/illustrations.js','swap/play.js','air/model.js','air/panel.js','air/play.js'])
exercise="""
() => {
 const panel=document.querySelector('#actions'),modal=document.querySelector('#closeLook');
 modal.showModal();
 let spoken='';
 speechSynthesis.speak=u=>{spoken=u.text};
 const errors=[];
 function check(test,msg){if(!test)throw Error(msg)}
 const fits=name=>{
   const y=modal.scrollHeight-modal.clientHeight,x=modal.scrollWidth-modal.clientWidth;
   if(x>1||y>1)errors.push([name,x,y]);
   const speech=panel.querySelector('.sxSpeech');
   if(speech&&speech.scrollHeight>speech.parentElement.clientHeight+2)errors.push([name,'speech']);
 };
 const tap=(sel)=>panel.querySelector(sel).click();
 const b=GMQWires.example();
 b.parked=[30,40];
 mountSchematic(panel,b,()=>{},()=>{});
 check(panel.querySelector('.pcb').ariaLabel.includes('634'),'spoken number');
 check(panel.querySelector('[data-end="40"]').ariaDescription.includes('Earlier'),'old dot');
 for(const id of [-1,600,-2,600])tap('[data-end="'+id+'"]');
 check(panel.innerText.includes('digit 3 again')&&GMQWires.join(b,-2,600).includes('digit 3 again'),'cancel before unplug');
 for(const id of [30,4,-3])tap('[data-end="'+id+'"]');
 check(panel.innerText.includes('Switch on.')&&b.parked[0]===40,'legacy priority');
 const air=GMQAir.fresh();
 panel.replaceChildren();
 mountAir(panel,air,()=>{},false);
 const hit=k=>tap('[data-air="'+k+'"]');
 fits('rack');
 hit('read');check(spoken.includes('2 batteries worth 100 each')&&!spoken.includes('232'),'rack narration');
 const run=(...keys)=>keys.forEach(k=>{hit(k);fits('air '+air.stage+' '+k)});
 run(7,'send',2,3,2,'send','break100','break10',4,'send','help','help',1,1,2,'send',1,'read');
 check(spoken.includes('one battery worth 1.'),'singular one');
 const ten=panel.querySelector('[data-air="10"]');
 check(ten.getAttribute('aria-keyshortcuts')==='0','shortcut');
 ten.dispatchEvent(new KeyboardEvent('keydown',{bubbles:true,key:'0'}));
 check(air.input==='10','ten selection');
 run('send',3,'send');
 check(panel.innerText.includes('115')&&!panel.innerText.includes('117'),'actual transfer');
 run('help','help',1,1,7,'send','break10','break100',1,4,'send',1,'read');
 check(spoken.includes('one battery worth 10.'),'singular ten');
 run(5,'send');check(air.stage===6,'fan');
 panel.replaceChildren();
 const practice=GMQSwap.example(),crew=GMQRadio.make();
 mountSwap(panel,practice,()=>{},crew);
 const swap=(...keys)=>keys.forEach(k=>{tap('[data-swap="'+k+'"]');fits('swap '+crew.active+' '+k)});
 swap(4,'send','open','manual','back',1,3,'send','next',1,2,'send','next',2,1,'send','mission','read');
 check(spoken.includes('Zip needs power.')&&spoken.includes('Echo needs power.'),'crew narration');
 swap('bot0',1,4,'send','bot2',2,2,'send','bot4',3,0,'send','bot3',2,3,'send',2,3,0,'send','read');
 check(spoken.includes('power in units')&&spoken.includes('5 for the light'),'tens feedback');
 swap('crew','bot1',1,1,'send','open',4,'send','bot3',1,8,'send','bot3');
 check(panel.innerText.includes('5 tens for the light + 18 tens for the radio = 23 tens'),'shares');
 swap('crew','read');
 check(spoken.includes('Can you hear me?')&&spoken.includes('Send two taps.'),'message options');
 swap('taps');check(crew.reply==='taps','tap reply');
 return errors;
}
"""
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=which('chromium'))
    for w,h in [(390,614),(390,844),(768,1024),(1024,768)]:
        page=browser.new_page(viewport=dict(width=w,height=h))
        page.set_content('<style>'+css+'</style><dialog id="closeLook"><div id="actions"></div><button class="return">Back to the room</button></dialog><script>'+js+'</script>')
        issues=page.evaluate(exercise)
        assert not issues,(w,h,issues)
        print(w,h,'PASS wire dots, rack, trays, speech text, light shares, review and call')
        page.close()
    browser.close()
