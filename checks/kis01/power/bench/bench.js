function mountAllocation(parent,d,persist){
 const M=GMQAllocation,{systems,targets,units,fmt}=M,art=powerShapes(),doc=window.document;
 function add(p,t,cls,txt=''){
   const a=doc.createElement(t);a.className=cls;a.textContent=txt;p.append(a);return a;
 }
 const root=add(parent,'section','pb');
 let view='work',msg='',speaking=false;
 const speech=window.speechSynthesis;
 function stop(){if(speaking)speech.cancel();speaking=false}
 function read(){
   stop();
   const script=[...root.querySelectorAll('[data-voice]')].map(a=>a.innerText).join('. ');
   const u=new SpeechSynthesisUtterance(script);u.lang='en';u.rate=.87;speaking=true;speech.speak(u);
 }
 function line(parent,text,cls=''){
   const a=add(parent,'div',cls,text);a.dataset.voice='';return a;
 }
 function button(p,key,text,fn,cls=''){
   const b=add(p,'button',cls,text);b.type='button';b.dataset.pb=key;b.onclick=fn;return b;
 }
 function change(key,r,k){
   stop();msg=M.step(d,key,r,k)||'';persist();render();
 }
 function page(next){stop();view=next;msg='';render()}
 function tile(p,k,n,title,key,fn){
   const a=button(p,key,'',fn,'pbTile pbK'+k);
   a.setAttribute('aria-label',title);
   const face=add(a,'span','pbPile');face.innerHTML=art.pile(k,n);
   // Leave space between rods even on a short phone. Only widen the
   // horizontal spacing and rods, keeping all ten segments visible.
   if(k===2&&n)face.firstChild.setAttribute('preserveAspectRatio','none');
   if(!n)face.classList.add('pbEmpty');
   if(d.done)a.disabled=true;
   return a;
 }
 function system(p,i){
   const row=add(p,'div','pbRow'+(i===d.row?' pbOn':''));
   const label=button(row,'row'+i,'',()=>change('pick',i),'pbLabel');
   label.disabled=d.done;label.setAttribute('aria-pressed',String(i===d.row));
   add(label,'span','pbIcon').innerHTML=art.icon(i);
   const content=add(label,'span','pbName');
   line(content,systems[i]);line(content,fmt(targets[i]),'pbValue');
   const report=d.reports[i];
   if(report!=null)line(content,report===0?'✓ Ready':report<0?'Needs more':'Too much',report===0?'pbReady':'pbAdjust');
   d.trays[i].forEach((n,k)=>tile(row,k,n,(n?'Return ':'Choose ')+systems[i]+' '+fmt(units[k]),'bin'+i+'-'+k,
     ()=>n?change('move',i,k):change('pick',i)));
 }
 function task(p){
   const grid=add(p,'div','pbGrid');
   const rack=add(grid,'div','pbRow pbRack');
   const supply=add(rack,'div','pbName');
   line(supply,'Ship total');line(supply,'4,460','pbValue');
   M.left(d).forEach((n,k)=>{
     const a=tile(rack,k,n,'Add '+fmt(units[k]),'pile'+k,()=>change('move',-1,k));
     line(a,fmt(units[k]),'pbDenom');
   });
   systems.forEach((_,i)=>system(grid,i));
   const controls=add(p,'div','pbControls');
   if(d.done){
     const i=M.exchange(d);
     line(controls,'All four systems are on!','pbHeadline');
     line(controls,'You used all 4,460 units. Ten hundreds made 1,000 for '+systems[i]+'.','pbSuccess');
     button(controls,'crew','See our moves',()=>page('crew'));return;
   }
   const prompt=d.row<0?'Tap a system name.':'Tap a top pile for '+systems[d.row]+'.';
   const hint=line(controls,msg||prompt,'pbGuide'+(msg?' pbNotice':''));hint.setAttribute('role','status');
   const amount=add(controls,'div','pbAmount');
   const name=add(amount,'label','','Blocks per tap');name.htmlFor='pbQty';
   button(amount,'less','−',()=>change('qty',d.qty-1)).disabled=d.qty===1;
   const qty=add(amount,'select','');qty.id='pbQty';
   for(let i=1;i<=24;i++)add(qty,'option','',String(i)).value=i;
   qty.value=d.qty;qty.onchange=()=>change('qty',Number(qty.value));
   button(amount,'more','+',()=>change('qty',d.qty+1)).disabled=d.qty===24;
   line(controls,'Tap blocks in a row to put them back.','pbSmall');
   const bar=add(controls,'div','pbBar');
   button(bar,'undo','Undo',()=>change('undo')).disabled=!d.moves.length;
   if(d.misses>=2)button(bar,'example','Example',()=>page('gems'));
   button(bar,'send','Send power',()=>change('send'),'pbGold');
 }
 function back(p){button(p,'back','Back to the bench',()=>page('work'),'pbGold')}
 function guide(p){
   line(p,'Power the ship','pbHeadline');
   line(p,'Each system needs the exact number beside its name.');
   line(p,'Choose a name. Tap a pile to move blocks. Count the blocks in each row.');
   line(p,'When the four rows are ready, tap Send power.');
   line(p,'Taking turns? Tap Pilot to pass the controls.');
   button(p,'example','Show me with gems',()=>page('gems'));
   button(p,'real','Use real blocks',()=>page('real'));
   back(p);
 }
 function real(p){
   line(p,'Build with a partner','pbHeadline');
   line(p,'Use 2 thousands, 22 hundreds, 24 tens and 20 ones.');
   line(p,'Share the blocks. Use all 4,460 units.');
   line(p,'Engine Core 1,237 · Navigation 1,193 · Shield 1,097 · Weapons 933','pbSuccess');
   line(p,'Show your teacher how you made each amount. When your teacher checks it, you’re done.');
   back(p);
 }
 function gems(p){
   const [h,t]=d.lesson,complete=h===10&&t===4;
   line(p,'The gem trader','pbHeadline');
   line(p,'“I need 1,040 gems. I have no bag of 1,000. I started with five bags of 100.”');
   const box=add(p,'div','pbGemBox');
   for(const [n,name] of [[h,100],[t,10]])for(let j=0;j<n;j++)add(box,'span','pbBag',String(name));
   line(p,msg||(complete?'1,040 gems! Ten bags of 100 made 1,000.':h<10?'We have '+fmt(h*100)+'. Add bags of 100 to make 1,000.':'We made 1,000. Can you finish the order?'),'pbSuccess');
   if(!complete){
     const buttons=add(p,'div','pbBar');
     button(buttons,'gem100','Add 100',()=>change('gem',0));
     button(buttons,'gem10','Add 10',()=>change('gem',1));
   }
   back(p);
 }
 function crew(p){
   line(p,'Our moves','pbHeadline');
   if(!d.done){
     line(p,'Pilot '+d.pilot+' has the controls. Take turns on this screen or play alone.');
     button(p,'pass','Pass to Pilot '+(3-d.pilot),()=>{M.step(d,'pass');persist();page('work')});
   }
   const log=add(p,'div','pbHistory');log.tabIndex=0;
   if(!d.moves.length)line(log,'No blocks moved yet.');
   for(const [who,i,k,n] of [...d.moves].reverse()){
     const row=add(log,'div','pbMove');
     add(row,'strong','', 'Pilot '+who);
     add(row,'span','',systems[i]);
     add(row,'span','',(n>0?'+':'−')+Math.abs(n)+' × '+fmt(units[k]));
   }
   if(!d.done&&d.moves.length){
     if(view==='clear')button(p,'confirm','Yes, empty all four rows',()=>{view='work';change('clear')});
     else button(p,'clear','Empty all rows',()=>page('clear'));
   }
   back(p);
 }
 function render(){
   const focus=doc.activeElement?.dataset.pb;
   root.replaceChildren();root.classList.toggle('pbDone',d.done);
   const header=add(root,'div','pbHeader');
   add(header,'span','pbBolt').innerHTML=art.icon(-1);
   line(header,view==='work'?(d.done?'Power on':'Power the ship'):'Power Bay','pbTitle');
   if(view==='work'&&!d.done){
     button(header,'crew','Pilot '+d.pilot+' ⇄',()=>page('crew'));
     button(header,'help','Help',()=>page('help'));
   }
   if(speech)button(header,'read','Read',read);
   if(view==='work'){
     if(!d.done)line(root,'Match the number on each row.','pbIntro');
     task(add(root,'div','pbLayout'));
   }else{
     const box=add(root,'div','pbPage');
     ({help:guide,gems,real,crew,clear:crew})[view](box);
   }
   if(focus)root.querySelector('[data-pb="'+focus+'"]')?.focus({preventScroll:true});
 }
 render();
 return {stop};
}
