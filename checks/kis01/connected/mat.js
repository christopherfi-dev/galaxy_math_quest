// Practice has its own supply and does not count towards the repair.
const mat=s.shipMat=GMQMat.restore(s.shipMat);
const matNames=['top right','right','bottom','left','top left'];
function matRing(example){
 const counts=example?GMQMat.sample(mat):mat.groups;
 const wedge=(i,n)=>{
   const pt=(r,a)=>[190+r*Math.cos(a),190+r*Math.sin(a)].map(x=>x.toFixed(2));
   const mid=(i+.5)*2*Math.PI/5-Math.PI/2,span=Math.PI/5-.014;
   const end=(r,sign)=>pt(r,mid+sign*span).join(' ');
   const body='M'+end(81,-1)+'A81 81 0 0 1 '+end(81,1)+'L'+end(184,1)+'A184 184 0 0 0 '+end(184,-1)+'Z';
   const name=matNames[i]+' section, '+n+(n===1?' token':' tokens');
   let dots='',remain=n;
   // Keep the first two fives away from the dividers. Extra rows fit all 35.
   for(const [radius,size,angle] of [[130,5,.96],[151,5,.96],[172,10,1.1],[110,8,1.12],[91,7,1.12]]){
     const used=Math.min(remain,size);
     dots+=many(used,k=>{
       const [x,y]=pt(radius,mid+angle*((k+.5)/size-.5));
       return '<circle class="powerToken" cx="'+x+'" cy="'+y+'" r="'+(radius<120?6.2:7.8)+'" fill="url(#coinLight)" stroke="#503b28" stroke-width="1.7"/>';
     });
     remain-=used;
   }
   return '<g class="slice" data-index="'+i+'" aria-label="'+name+'" '+
     (mat.done?'role="img"':'role="button" tabindex="0"')+'><path d="'+body+'"/>'+dots+'</g>';
 };
 const shuttle=path('M190 128 Q216 151 208 223L225 244L196 236H184L155 244L172 223Q164 151 190 128','#e4eafa',ink,4)+
   circle(190,168,10,blue,ink,3)+path('M178 221H202L198 238H182Z',red,ink,3)+
   many(4,i=>circle(178+(i%2)*6,185+i*8,4,'#442e2b','#946251',1.3))+
   path('M128 171l17 2 -8 10 16 8M119 205l11 -6 14 12','none',red,4);
 const ship='<image href="'+roomArt.dockShip+'" x="115" y="151" width="150" height="75"/>';
 return '<svg class="matRing" viewBox="0 0 380 380" role="group" aria-label="'+
   (example?'Damaged test shuttle with five shield sections':'My practice shield with five sections')+'">'+
   '<defs><radialGradient id="coinLight" cx=".34" cy=".23" r=".87"><stop stop-color="#fffac7"/><stop offset=".5" stop-color="#ffd05c"/><stop offset="1" stop-color="#f59521"/></radialGradient></defs>'+
   circle(190,190,187,'#071b2d','#6cb4cf',3)+counts.map((n,i)=>wedge(i,n)).join('')+
   circle(190,190,76,'#0b1b30','#567998',2)+(example?shuttle:ship)+'</svg>';
}
function openMat(){
 const example=!mat.seen;
 say(example?'Rocks hit this test shuttle. Where did they get through?':
   mat.done?'Every side has the same protection.':'Share all '+mat.total+' tokens equally across 5 sections. Enter how many go in each.');
 const make=(parent,tag,cls,text='')=>{
   const node=document.createElement(tag);
   node.className=cls;node.textContent=text;parent.append(node);return node;
 };
 const press=(parent,text,fn,cls='')=>{
   const b=make(parent,'button',cls,text);b.type='button';b.onclick=fn;return b;
 };
 const board=make($('actions'),'section','matBoard'+(mat.done?' balanced':''));
 board.tabIndex=-1;board.setAttribute('aria-label','Shield practice');
 const sky=make(board,'div','matSky');
 const side=make(board,'div','matSide');
 const line=make(board,'div','matNote');
 line.setAttribute('role','status');
 const tell=msg=>line.textContent=msg;
 const update=()=>{
   sky.innerHTML=matRing(example);
   for(const slice of sky.querySelectorAll('[role=button]')){
     const i=+slice.dataset.index;
     slice.onclick=()=>{
       if(sky.inert)return;
       if(example){
         sky.querySelector('.chosen')?.classList.remove('chosen');
         slice.classList.add('chosen');
         if(GMQMat.sample(mat)[i]*5>=mat.total)return tell('No dents here. Look for a section with fewer tokens.');
         mat.seen=true;save();
         side.replaceChildren();
         make(side,'h3','','You found a weak side.');
         make(side,'p','','The rocks got through where there were fewer tokens.');
         press(side,'Practise on my ship',()=>present(openMat),'gold');
         sky.querySelectorAll('.slice').forEach(el=>{el.onclick=null;el.removeAttribute('tabindex');el.setAttribute('role','img')});
         tell('');return;
       }
       const msg=GMQMat.place(mat,i);
       if(msg)return tell(msg);
       save();tell('');update();showLeft();
     };
     slice.onkeydown=e=>{
       if(!['Enter',' '].includes(e.key)||!slice.onclick)return;
       e.preventDefault();e.stopPropagation();slice.onclick();sky.querySelectorAll('.slice')[i].focus({preventScroll:true});
     };
   }
 };
 update();
 if(example){
   make(side,'h3','',mat.total+' tokens · 5 sections');
   make(side,'p','','Two sections have too few tokens. Tap either one.');
   return;
 }
 if(mat.done){
   make(side,'h3','','Balanced!');
   make(side,'p','','You put '+mat.groups[0]+' tokens on each of the five sides. All '+mat.total+' are in place.');
   make(side,'p','','All five sections of your practice shield are green!');
   return;
 }
 const pile=make(board,'div','supply');
 const showLeft=()=>{
   const n=GMQMat.left(mat);
   pile.textContent=n===1?'1 token left':n+' tokens left';
 };
 showLeft();
 const controls=make(side,'div','matControls'),aside=make(side,'div','matAside');
 aside.hidden=true;
 const keys=make(controls,'div','matKeys');
 const title=make(keys,'label','','How many in each?');
 const digits=make(keys,'output','',mat.digits||'–');
 digits.id='groupSize';title.htmlFor=digits.id;
 function type(value){
   if(value==='⌫')mat.digits=mat.digits.slice(0,-1);
   else if(mat.digits.length<2)mat.digits+=value;
   else return tell('Erase a digit to change your number.');
   save();digits.textContent=mat.digits||'–';tell(mat.tool===GMQMat.tools[0]?groupGuide():'');
 }
 for(const d of '123456789⌫0'){
   const b=press(keys,d,()=>type(d));
   if(d==='⌫')b.setAttribute('aria-label','Erase one digit');
 }
 press(keys,'Clear',()=>{mat.digits='';save();digits.textContent='–';guide()});
 const modes=make(controls,'div','matTools');
 const highlight=()=>[...modes.children].forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===mat.tool)));
 const groupGuide=()=>+mat.digits?'Tap a section to set its total to '+Number(mat.digits)+'.':
   mat.digits?'Choose a number above 0.':'Choose a number. Tap a section to set its total.';
 const guide=()=>tell([groupGuide(),'Tap a section to add one token.','Tap a section to take one token back.'][GMQMat.tools.indexOf(mat.tool)]);
 GMQMat.tools.forEach(name=>press(modes,name,()=>{
   mat.tool=name;save();highlight();guide();
 }));
 highlight();guide();
 const row=make(controls,'div','matCheck');
 press(row,'Check',()=>{
   const msg=GMQMat.feedback(mat);
   if(msg)return tell(msg);
   mat.done=true;save();present(openMat);
 },'gold');
 function panel(help){
   sky.inert=true;controls.hidden=true;aside.hidden=false;aside.replaceChildren();tell('');
   if(help){
     make(aside,'h3','','Try a smaller set');
     make(aside,'p','','Share 6 tokens between 3 ships. Give each ship one token at a time.');
     const view=make(aside,'div','miniShare');
     view.setAttribute('aria-live','polite');view.setAttribute('aria-atomic','true');
     let dealt=0;
     const deal=press(aside,'Give one to each',()=>{dealt++;draw()});
     function draw(){
       const left=6-dealt*3;
       view.innerHTML='<div role="img" aria-label="'+left+' tokens left to share">'+('● '.repeat(left)||'All shared')+'</div>'+
        many(3,i=>'<div role="img" aria-label="Ship '+(i+1)+' has '+dealt+(dealt===1?' token':' tokens')+'"><img alt="" src="'+roomArt.dockShip+'">'+('● '.repeat(dealt))+'</div>');
       deal.hidden=dealt===2;
       if(dealt===2)tell('How many does each ship have? Can you try that with five sections?');
     }
     draw();
   }else{
     make(aside,'h3','','Start over?');
     make(aside,'p','','This puts all the tokens back and clears your number.');
     press(aside,'Yes, start over',()=>{
       Object.assign(mat,GMQMat.fresh(mat.total),{seen:true});save();present(openMat);
     });
   }
   press(aside,help?'Back to my shield':'Keep my work',()=>{
     aside.hidden=true;controls.hidden=false;sky.inert=false;guide();
     board.focus({preventScroll:true});
   },'gold');
   aside.querySelector('button').focus({preventScroll:true});
 }
 press(row,'Help',()=>panel(true));
 press(row,'Start over',()=>panel(false));
 board.onkeydown=e=>{
   if(e.altKey||e.metaKey||e.ctrlKey||controls.hidden)return;
   if(/^\d$/.test(e.key)||e.key==='Backspace'){
     e.preventDefault();e.stopPropagation();type(e.key==='Backspace'?'⌫':e.key);
   }
 };
 requestAnimationFrame(()=>{if(board.isConnected&&modal.open)board.focus({preventScroll:true})});
}
