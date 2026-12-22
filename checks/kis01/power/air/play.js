function mountAir(parent,d,save,again,finish){
 const M=GMQAir,doc=window.document;
 const add=(p,kind,cls='',text='')=>{
   const a=doc.createElement(kind);a.className=cls;a.textContent=text;p.append(a);return a;
 };
 const put=(p,cls,text,voice='')=>{
   const a=add(p,'div',cls,text);a.dataset.airSay=voice||text;return a;
 };
 const root=add(parent,'section','ap');
 let speaking=false;
 const speech=window.speechSynthesis;
 function stop(){if(speaking)speech.cancel();speaking=false}
 function act(key){
   stop();
   if(key==='read'){
     const words=[...root.querySelectorAll('[data-air-say]')].map(e=>e.dataset.airSay).filter(Boolean);
     const u=new SpeechSynthesisUtterance(words.map(s=>/[.!?]$/.test(s)?s:s+'.').join(' '));
     u.rate=.88;u.lang='en';speech.speak(u);speaking=true;return;
   }
   if(key==='again'&&again&&d.stage===6)Object.assign(d,M.fresh((d.run+1)%M.runs.length));
   else M.act(d,key);
   save();paint(key);
 }
 function button(p,key,text,cls=''){
   const b=add(p,'button',cls,text);b.dataset.air=key;b.type='button';b.onclick=()=>act(key);
   return b;
 }
 function cell(p,n){
   return add(p,'span','apCell apB'+n,String(n));
 }
 function rack(p,items,label){
   const box=add(p,'div','apRack');
   put(box,'apLabel',label);
   const row=add(box,'div','apCells');
   const spoken=[];
   for(const [i,n] of [100,10,1].entries()){
     if(!items[i])continue;
     const group=add(row,'div','apLot');
     if(items[i]>4)group.classList.add('apRows');
     for(let k=0;k<items[i];k++)cell(group,n);
     spoken.push(items[i]===1?'One battery worth '+n:items[i]+' batteries worth '+n+' each');
   }
   row.dataset.airSay=spoken.join('. ');
 }
 function paint(key){
   const focus=doc.activeElement?.dataset.air,t=M.prompt(d),f=t.field;
   const tray=t.step==='tray',read=tray||t.step==='read',load=t.step==='load',done=t.step==='done';
   root.className='ap ap'+t.step;root.replaceChildren();
   const head=add(root,'div','apHead');
   add(head,'strong','','Emergency Power');
   if(!done)button(head,'help','Help').setAttribute('aria-pressed',String(f.help));
   if(speech)button(head,'read','Read to me');
   const main=add(root,'div','apBody'),visual=add(main,'div','apVisual');
   const fromRack=t.step==='read';
   if(fromRack)put(visual,'apText',t.r?
     'We started with '+M.value(t.base)+' units. Life support used '+M.value(d.sent[0].load)+'.':
     'The ship has lost power. We need spare batteries to keep the air moving.');
   const art=add(visual,'div','apArt');art.innerHTML=airInstruments(d.sent.length);
   const status=add(visual,'div','apStatus');
   ['Life support','Air pumps'].forEach((name,i)=>{
     const on=i<d.sent.length;
     put(status,on?'lit':'',(on?'✓ ':'')+name+(on?' on':' off'));
   });
   const side=add(main,'div','apSide');
   if(done){
     put(side,'apTitle','Emergency Power passed!');
     put(side,'apText','The red ribbon is flying! The pumps are moving air through the ship again.');
     rack(visual,t.store,'Still in the rack');
     put(side,'apOK','✓ Both systems are on');
     if(finish)finish(side);
     if(again)button(side,'again','Try new batteries','apGold');
     return;
   }
   if(t.step==='break'){
     const example=add(visual,'div','apRack apExample');
     put(example,'apLabel',t.r?'10 tens':'10 ones');
     const group=add(example,'div','apLot apRows');
     for(let i=0;i<10;i++)cell(group,t.unit);
   }else if(load){
     const aim=add(visual,'div','apTargets');
     for(const [label,value] of [['In Lamp Bot’s tray',t.packed],[t.r?'Air pumps need':'Life support needs',t.need]]){
       const block=add(aim,'div','apTarget');
       put(block,'apLabel',label);
       put(block,'apValue',value+' units');
     }
     const chosen=add(visual,'div','apAdd');
     put(chosen,'apLabel','Batteries to add');
     const cells=add(chosen,'div','apTen');
     if(!f.input)put(cells,'apBlank','Choose how many.');
     for(let i=0;i<Number(f.input);i++)cell(cells,t.unit);
   }else if(tray)rack(visual,t.tray,'Lamp Bot’s tray');
   else rack(visual,t.store,t.r?'Batteries left after powering life support':'Power in each battery');
   if(tray)put(side,'apText','Lamp Bot packed these batteries first. The new '+t.word+' are still on the rack.');
   else if(load)put(side,'apText','Fill the tray to exactly '+t.need+' units to start '+(t.r?'the air pumps.':'life support.'));
   else if(!read)put(side,'apText',(t.r?'The air pumps':'The life support controls')+' need smaller batteries. Split one pack without losing power.');
   const q=add(side,'div','apAsk');
   const prompt=tray?'How many units are in Lamp Bot’s tray?':
     read?(t.r?'How many units are left for the air pumps?':'How many units are in the whole rack?'):
     load?'How many '+t.word+' should you add?':'Which battery is worth exactly 10 '+t.word+'?';
   const question=put(q,'apTitle',prompt);
   question.setAttribute('role','status');
   if(read||load){
     const amount=add(q,'output','apAmount',f.input||'?');
     amount.setAttribute('aria-label',load?(t.r?'Tens':'Ones')+' to add':'Units of power');
     if(f.input)amount.dataset.airSay='You chose '+(f.input==='1'?(load?'one battery worth '+t.unit:'one unit'):f.input+' '+(load?t.word:'units'))+'.';
   }
   const note=put(side,'apNote'+(f.checked&&!f.help?' apMiss':''),M.clue(d));
   note.setAttribute('role','status');
   if(t.step==='break'){
     const buttons=add(side,'div','apChoice');
     for(const n of (d.run%2?[10,100]:[100,10])){
       const b=button(buttons,'break'+n,'Break apart');cell(b,n);
       b.dataset.airSay='Break apart a battery worth '+n;
     }
   }else{
     const pad=add(side,'div','apPad');
     for(let i=1;i<=10;i++){
       const k=String(i%10===0&&!load?0:i),b=button(pad,k,k);
       if(load)b.setAttribute('aria-pressed',String(f.input===k));
       if(load&&i===10){
         b.setAttribute('aria-keyshortcuts','0');
         b.title='Press 0 to choose 10';
       }
     }
     const bar=add(side,'div','apBar');
     if(read)button(bar,'erase','⌫').setAttribute('aria-label','Erase a digit');
     const count=Number(f.input);
     const label=count===1?'Add a battery worth '+t.unit:count?'Add '+count+' '+t.word:'Add batteries';
     const send=button(bar,'send',tray?'Check tray':read?'Check power':label,'apGold');
     send.disabled=!f.input||f.checked;
   }
   if(focus)root.querySelector('[data-air="'+focus+'"]')?.focus({preventScroll:true});
 }
 root.addEventListener('keydown',e=>{
   if(e.ctrlKey||e.altKey||e.metaKey)return;
   const step=M.prompt(d).step;
   if((step==='read'||step==='load'||step==='tray')&&(/^[0-9]$/.test(e.key)||step!=='load'&&e.key==='Backspace')){
     e.preventDefault();act(e.key==='Backspace'?'erase':step==='load'&&e.key==='0'?'10':e.key);
   }
 });
 paint();return {stop};
}
