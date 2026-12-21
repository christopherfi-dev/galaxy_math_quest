// Filled by draw.py with the same animation as KIS 07. No selection or save
// code here. The host has already reserved the part, even if this page closes.
function playPartDraw(st,p,{i,how},resume,onReady){
 const document=window.document;
 const fx=document.createElement('div');
 fx.id='pvfx';
 fx.setAttribute('aria-hidden','true');
 const $=id=>fx.querySelector('#'+id);
 const calm=resume || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const V=PVER[p][i], T=PTIER[i];
 const W=st.clientWidth,H=st.clientHeight,cw=Math.max(70,Math.min(120,W*.14)),ch=cw*1.4;
 st.replaceChildren(fx);
 /*cards*/`;
 /*timing*/
 const frame=now=>{
   if(!fx.isConnected || !fx.closest('dialog[open]'))return;
   const t=calm?1600:now-t0;
   sp.clearRect(0,0,W,H);
   /*motion*/
   if(flipped && !shown && (calm || t>spin+1500)){
     shown=true;
     onReady();
   }
   if(calm){
     if(i===3)$('pvbig').style.transform='none';
     return;
   }
   if(!shown || parts.length || i===3)requestAnimationFrame(frame);
 };
 if(calm)flipped=true;
 requestAnimationFrame(frame);
}
