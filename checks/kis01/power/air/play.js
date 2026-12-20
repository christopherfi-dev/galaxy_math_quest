function mountAir(parent,d,save,again){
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
     const u=new SpeechSynthesisUtterance([...root.querySelectorAll('[data-air-say]')].map(e=>e.dataset.airSay).join('. '));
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
     for(let k=0;k<items[i];k++){cell(group,n);spoken.push(n)}
   }
   row.dataset.airSay=spoken.join(', ');
 }
 function paint(key){
   const focus=doc.activeElement?.dataset.air,t=M.task(d);
   const read=t.step==='read',load=t.step==='load',done=t.step==='done';
   root.className='ap ap'+t.step;root.replaceChildren();
   const head=add(root,'div','apHead');
   add(head,'strong','','Emergency Power');
   if(!done)button(head,'help','Help').setAttribute('aria-pressed',String(d.help));
   if(speech)button(head,'read','Read to me');
   const main=add(root,'div','apBody'),visual=add(main,'div','apVisual');
   const art=add(visual,'div','apArt');art.innerHTML=airInstruments(d.sent.length);
   const status=add(visual,'div','apStatus');
   ['Life support','Air pumps'].forEach((name,i)=>{
     const on=i<d.sent.length;
     put(status,on?'lit':'',(on?'✓ ':'')+name+(on?' on':' off'));
   });
   const side=add(main,'div','apSide');
   if(done){
     put(side,'apTitle','The air is moving!');
     put(side,'apText','Look at the red ribbon. The spare batteries passed the test.');
     rack(visual,t.store,'Still in the rack');
     put(side,'apOK','✓ Both systems are on');
     if(again)button(side,'again','Try new batteries','apGold');
     return;
   }
   if(load){
     rack(visual,t.tray,'Pip’s tray');
     const more=add(visual,'div','apUnpack');
     put(more,'apLabel',t.r?'1 hundred becomes 10 tens':'1 ten becomes 10 ones');
     const cells=add(more,'div','apTen'+(key==='break10'||key==='break100'?' apPop':''));
     for(let k=1;k<=10;k++){
       const a=cell(cells,t.unit);
       if(k<=Number(d.input))a.classList.add('picked');
     }
   }else rack(visual,t.store,d.stage<3?'Spare batteries':'Batteries left');
   if(read){
     put(side,'apText',t.r?'Life support is on! Now start the air pumps.':'Test your ship’s spare batteries. Can you get the air moving?');
   }else{
     put(side,'apNeed',(t.r?'Air pumps need ':'Life support needs ')+t.need+' units.');
   }
   const q=add(side,'div','apAsk');
   const prompt=read?(t.r?'How many units are left?':'How many units in all?'):
     load?'How many more '+t.word+'?':t.r?'Which battery will you break apart?':'Which battery can give us more ones?';
   const question=put(q,'apTitle',prompt);
   question.setAttribute('role','status');
   if(read||load){
     const amount=add(q,'output','apAmount',d.input||'?');
     if(d.input)amount.dataset.airSay='You chose '+d.input;
   }
   const note=put(side,'apNote'+(d.checked&&!d.help?' apMiss':''),M.clue(d));
   note.setAttribute('role','status');
   if(t.step==='break'){
     const buttons=add(side,'div','apChoice');
     for(const n of (d.run%2?[10,100]:[100,10])){
       const b=button(buttons,'break'+n,'Break apart');cell(b,n);
       b.dataset.airSay='Break apart a '+n;
     }
   }else{
     const pad=add(side,'div','apPad');
     for(let i=1;i<=10;i++){
       const k=String(i%10===0&&!load?0:i),b=button(pad,k,k);
       if(load)b.setAttribute('aria-pressed',String(d.input===k));
     }
     const bar=add(side,'div','apBar');
     if(read)button(bar,'erase','⌫').setAttribute('aria-label','Erase a digit');
     const send=button(bar,'send',read?'Check power':'Send power','apGold');
     send.disabled=!d.input||d.checked;
   }
   if(focus)root.querySelector('[data-air="'+focus+'"]')?.focus({preventScroll:true});
 }
 root.addEventListener('keydown',e=>{
   if(e.ctrlKey||e.altKey||e.metaKey)return;
   const step=M.task(d).step;
   if((step==='read'||step==='load')&&(/^[0-9]$/.test(e.key)||step==='read'&&e.key==='Backspace')){
     e.preventDefault();act(e.key==='Backspace'?'erase':step==='load'&&e.key==='0'?'10':e.key);
   }
 });
 paint();return {stop};
}
