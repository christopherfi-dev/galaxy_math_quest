// Common touchscreen panel for the station and the standalone print study.
function mountSchematic(box,b,saveBoard,powered,caption=''){
 const W=GMQWires,ds=W.digits(b),four=ds.length===4;
 const doc=window.document;
 const colors=['#ffbc50','#50def9','#ff8299','#c2a1ff'];
 const spots=new Map(),keys=new Map();
 const pos=four?[200,400,600,800]:[275,500,725];
 const edges=[...pos.map(x=>[x,91,'top']),[833,181,'right'],[833,334,'right'],
   ...(four?pos.slice().reverse():[614,386]).map(x=>[x,430,'bottom']),[167,334,'left'],[167,181,'left']];
 ds.forEach((_,i)=>spots.set(-i-1,[500+(i-(ds.length-1)/2)*(four?102:121),302,'core']));
 b.labels.forEach((n,i)=>spots.set(n,edges[i]));
 function make(tag,cls,el,txt=''){
   const node=doc.createElement(tag);node.className=cls;node.textContent=txt;el.append(node);return node;
 }
 const root=make('section','schematic',box);
 const pcb=make('div','pcb'+(four?' four':''),root);
 const artwork=make('div','etching',pcb);
 const vector=content=>'<svg viewBox="0 0 1000 520" preserveAspectRatio="none" aria-hidden="true">'+content+'</svg>';
 // Unpowered printed traces end at small vias. The flexible cables sit
 // above the copper. No background trace links a digit to an answer.
 let traces='';
 for(let i=0;i<4;i++){
   const corner=i%2?'translate(1000,0) scale(-1,1)':'';
   const flip=i>1?'translate(0,520) scale(1,-1)':'';
   traces+='<g transform="'+corner+' '+flip+'"><circle cx="26" cy="26" r="12" fill="#718482" stroke="#102626" stroke-width="4"/><path d="M20 32L32 20" stroke="#172528" stroke-width="5"/>';
   for(let k=0;k<4;k++){
     const x=114+k*13,y=35+k*12;
     traces+='<path d="M8 '+(y+38)+'H'+(x-40)+'l38 38v50" fill="none" stroke="#437068" stroke-width="3"/><circle cx="'+(x-2)+'" cy="'+(y+126)+'" r="4" fill="#8aa68c"/>';
   }
   traces+='<path d="M180 260h64l68-68M180 247h58l75-75h58M180 234h52l70-70" fill="none" stroke="#326a64" stroke-width="3"/></g>';
 }
 artwork.innerHTML=vector(traces);
 make('div','die',pcb);
 const cables=make('div','cables',pcb);
 const format=n=>n.toLocaleString('en-US');
 pcb.setAttribute('role','group');
 pcb.setAttribute('aria-label','Wire the number '+format(b.n)+'.');
 function connect(end){
   const error=W.tap(b,end);hint=false;paint(error);saveBoard();
 }
 for(const [id,[x,y,direction]] of spots){
   const digit=id<0,txt=digit?ds[-id-1]:format(id);
   const k=make('button','contact '+direction,pcb);
   k.type='button';k.dataset.end=id;k.style.left=x/10+'%';k.style.top=y/5.2+'%';
   make('span','stamp',k,txt);make('span','jack',k);
   k.setAttribute('aria-label',(digit?'Digit ':'Value ')+txt);
   k.onclick=e=>{if(!e.detail||!ignore)connect(id)};
   keys.set(id,k);
 }
 // Keep the cable paths and their digit buttons on the same centres.
 // The dialog opens after paint, and can rotate while a wire is selected.
 const fit=new ResizeObserver(()=>{
   if(!pcb.isConnected){fit.disconnect();return}
   if(!pcb.clientWidth)return;
   const step=Math.max(four?102:121,47000/pcb.clientWidth);
   ds.forEach((_,i)=>{
     const id=-i-1,x=500+(i-(ds.length-1)/2)*step;
     spots.get(id)[0]=x;
     keys.get(id).style.left=x/10+'%';
   });
   draw();
 });
 fit.observe(pcb);
 const bar=make('div','wireBar',root);
 const help=make('button','jackHelp',bar,'Help');
 const status=make('div','signal',bar);status.setAttribute('role','status');
 const test=make('button','gold checkPower',bar,'Switch on');
 help.type=test.type='button';
 let hint=false,ignore=false,drag=null;
 const start='Tap a digit in the middle. Then tap its value on the edge.';
 function pathFor(i,v){
   const [x,y]=spots.get(-1-i),[u,w,side]=spots.get(v);
   if(side==='bottom')return 'M'+x+' '+y+'C'+x+' '+(353+i*13)+' '+u+' '+(360+i*10)+' '+u+' '+w;
   const sign=u===500?(i<ds.length/2?-1:1):u<500?-1:1;
   const lane=350+i*19,rail=500+sign*(242+i*15);
   const bend='M'+x+' '+y+' C'+x+' '+(lane+14)+' '+(x+sign*38)+' '+lane+' '+(x+sign*68)+' '+lane;
   if(side!=='top')return bend+' C'+rail+' '+lane+' '+rail+' '+w+' '+u+' '+w;
   return bend+' Q'+rail+' '+lane+' '+rail+' '+(lane-58)+' L'+rail+' 199 C'+rail+' 115 '+u+' 165 '+u+' '+w;
 }
 function strand(d,color){
   return '<path d="'+d+'" fill="none" stroke="#041418" stroke-width="15"/>'+
     '<path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="9"/>'+
     '<path d="'+d+'" fill="none" stroke="white" stroke-opacity=".34" stroke-width="2" transform="translate(0,-2)"/>';
 }
 function draw(tail=''){
   cables.innerHTML=vector(b.links.map((v,i)=>v===null?'':strand(pathFor(i,v),colors[i])).join('')+tail);
 }
 function paint(msg){
   for(const [id,k] of keys){
     const i=id<0?(b.links[-id-1]===null?-1:-id-1):b.links.indexOf(id);
     k.classList.toggle('wired',i>=0);
     k.classList.toggle('armed',id===b.pending);
     k.classList.toggle('parked',b.parked.includes(id));
     k.style.setProperty('--lead',colors[i]||'#fff');
     k.disabled=b.powered;
     k.setAttribute('aria-pressed',String(i>=0||id===b.pending));
     const state=id===b.pending?'Selected':'Free';
     k.setAttribute('aria-description',i>=0?'Digit '+ds[i]+' wired to '+format(b.links[i]):
       b.parked.includes(id)?'Earlier choice. '+state:state);
   }
   draw();
   root.classList.toggle('powered',b.powered);
   help.textContent=hint?'Hide help':'Help';
   help.hidden=test.hidden=b.powered;
   if(b.powered)status.textContent=format(b.n)+' = '+b.links.map(format).join(' + ');
   else if(hint){
     const [a,c,d]=[2,3,4,5,6,7,8,9,1].filter(n=>!ds.includes(n));
     status.textContent='In '+a+c+d+', the '+c+' means '+c+'0. In '+a+d+c+', it means '+c+'.';
   }else if(msg)status.textContent=msg;
   else if(b.pending!==null)status.textContent=b.pending<0?'You picked the digit '+ds[-b.pending-1]+'. Tap its value.':
     'You picked '+format(b.pending)+'. Tap the digit worth that much.';
   else if(b.links.every(Boolean))status.textContent='Ready to test? Tap Switch on.';
   else if(b.parked.length)status.textContent='Dots show values you picked before. You can change them.';
   else status.textContent=b.links.some(Boolean)?'Tap a digit, then its value. Tap a wire end to unplug it.':caption||start;
 }
 help.onclick=()=>{hint=!hint;if(hint)b.helped=true;paint();saveBoard()};
 test.onclick=()=>{hint=false;const msg=W.test(b);paint(msg);saveBoard();if(b.powered)powered()};
 pcb.onpointerdown=e=>{
   const k=e.target.closest('[data-end]');
   if(!k||!e.isPrimary||e.button!==0||b.powered)return;
   ignore=false;
   drag={id:e.pointerId,k,source:Number(k.dataset.end),x:e.clientX,y:e.clientY};
   k.setPointerCapture(e.pointerId);
 };
 pcb.onpointermove=e=>{
   if(!drag||e.pointerId!==drag.id)return;
   if(!drag.moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<8)return;
   drag.moved=true;
   const r=pcb.getBoundingClientRect(),[x,y]=spots.get(drag.source);
   const u=(e.clientX-r.x)*1000/r.width,v=(e.clientY-r.y)*520/r.height;
   draw(strand('M'+x+' '+y+'Q'+((u+x)/2)+' '+(Math.max(y,v)+30)+' '+u+' '+v,'#edfaff'));
 };
 pcb.onpointerup=e=>{
   if(!drag||e.pointerId!==drag.id)return;
   const from=drag;drag=null;
   if(!from.moved)return;
   const dest=doc.elementFromPoint(e.clientX,e.clientY)?.closest('[data-end]');
   draw();
   if(dest===from.k)return;
   ignore=true;
   if(dest&&pcb.contains(dest)){
     const error=W.join(b,from.source,Number(dest.dataset.end));
     hint=false;paint(error);saveBoard();
   }
 };
 pcb.onpointercancel=()=>{drag=null;draw()};
 paint();
}
