// The engine wall and its close-up project the same deal and trial fit.
// A pencil slash is a reminder. A solid shape is a physical plug.
const plugs=s.plugs=GMQPlugs.restore(s.plugs)||GMQPlugs.fresh();
const plugKinds=[['Diamond','#ff867d'],['Circle','#78bfff'],['Triangle','#82e8a6'],['Square','#ffd35e']];
const engineOn='Every plug fits. The engine test light is on.';
function plugIcon(k,full){
 const c=plugKinds[k][1],f=full?c:'#081b30';
 const shape=[()=>path('M20 3L34 20L20 37L6 20Z',f,c,3.3),
  ()=>circle(20,20,14,f,c,3.3),
  ()=>path('M20 4L36 34H4Z',f,c,3.3),
  ()=>rect(6,6,28,28,f,4,c,3.3)][k]();
 return shape+(full?circle(20,21,4.4,'#283b52','#fff8df',1.8):'');
}
function engineFace(){
 const {filled}=GMQPlugs.result(plugs);
 const led=plugs.lit?ice:'#364759';
 return rect(0,0,100,100,'#23394e',8,'#9aaecd',2.5)+
   many(2,i=>rect(7+i*67,6,18,11,'#0b1e2d',2)+many(3,j=>rect(9+i*67+j*5,8,3,7,blue,1,'none')))+
   rect(30,5,40,13,'#071728',6)+rect(33,8,34,7,led,4,plugs.lit?white:'#5b7993',1)+
   rect(3,23,94,53,'#071727',3,'#c78852',2.2)+
   many(36,i=>{
     const k=plugs.slots[i];
     if(k===null)return '';
     return '<g transform="translate('+(5+i%9*10)+' '+(25+Math.floor(i/9)*12)+') scale(.24 .30)">'+plugIcon(k,filled[i])+'</g>';
   })+many(2,i=>rect(9+i*49,83,32,8,led,3,'#0e2033',2));
}
function inspectEngine(){
 say(plugs.lit?engineOn:'The test light is off. Each socket needs a plug of the same shape.',[
  [plugs.lit?'Look back':plugs.started?'Keep counting':'Look inside',()=>{
    plugs.started=true;save();engineDesk();
  },true],leave]);
}
function engineDesk(){
 const d=plugs;
 say('Engine plugs');
 const box=document.createElement('section');
 box.id='engineDesk';$('actions').append(box);
 function make(parent,tag,cls,text=''){
   const el=document.createElement(tag);el.className=cls;el.textContent=text;parent.append(el);return el;
 }
 function key(parent,cls,text,fn){
   const el=make(parent,'button',cls,text);el.type='button';el.onclick=fn;return el;
 }
 const title=make(box,'div','engineTitle');
 const prompt=make(title,'strong','');
 const light=make(title,'span','engineLamp');
 const board=make(box,'div','socketPanel');
 const sockets=[];
 for(const [i,k] of d.slots.entries()){
   if(k===null){make(board,'div','blankSocket');continue}
   const b=key(board,'engineSocket','',()=>{GMQPlugs.mark(d,i);save();paintSockets()});
   b.dataset.socket=i;
   sockets.push({b,i,k});
 }
 const tools=make(box,'div','countTools');
 const tip=make(tools,'span','');
 const cover=key(tools,'','',()=>{
   d.covered=!d.covered;save();paintSockets();message();
 });
 const orders=make(box,'div','plugOrders');
 const controls=plugKinds.map(([name],k)=>{
   const b=key(orders,'plugChoice','',()=>{
     d.active=k;save();paintOrder();
   });
   b.innerHTML=svg(plugIcon(k,true),40,40);
   make(b,'span','plugName',name);
   const qty=make(b,'strong','qty'),extra=make(b,'span','extras');
   return {b,qty,extra};
 });
 const digits=make(box,'div','plugDigits');
 digits.setAttribute('role','group');
 function number(n){
   GMQPlugs.enter(d,n);save();paint();
 }
 for(let n=0;n<=9;n++)key(digits,'',String(n),()=>number(n));
 key(digits,'erase','Erase',()=>number(null));
 const foot=make(box,'div','plugBottom');
 const help=key(foot,'','Help',()=>{
   showingHelp=!showingHelp;
   if(showingHelp){d.helped=true;save()}
   message();
 });
 const note=make(foot,'div','plugNote');note.setAttribute('role','status');
 const test=key(foot,'gold','Test plugs',()=>{
   showingHelp=false;
   if(!GMQPlugs.test(d)){
     d.active=d.order.indexOf(null);save();paintOrder();message();
     note.textContent='Choose a number for each shape.';return;
   }
   save();paint();
   if(d.lit){
     creditEngine();
     lines=[...lines.slice(-3),{text:engineOn}];drawLog();
   }
 });
 let showingHelp=false;
 function paintSockets(){
   cover.textContent=d.covered?'Show marks':'Hide marks';
   cover.hidden=!d.marks.length;
   tip.textContent=d.lit?'All four kinds fit.':(d.covered?'Your marks are hidden. ':'')+
     (d.tested?'Filled shapes are plugs. Outlines are empty sockets.':
      d.covered?'':'Want to mark a socket you’ve counted? Tap it. Tap again to undo.');
   const {filled}=GMQPlugs.result(d);
   for(const {b,i,k} of sockets){
     const marked=!d.covered&&d.marks.includes(i);
     b.innerHTML=svg(plugIcon(k,filled[i]),40,40);
     b.setAttribute('aria-label',plugKinds[k][0]+' socket'+(d.tested?(filled[i]?', plugged':', empty'):''));
     b.setAttribute('aria-pressed',String(marked));b.disabled=d.covered||d.lit;
   }
 }
 function paintOrder(){
   const {spares}=GMQPlugs.result(d);
   controls.forEach(({b,qty,extra},k)=>{
     const n=d.order[k],left=spares[k],spare=left+' spare'+(left===1?'':'s');
     b.setAttribute('aria-pressed',String(!d.lit&&d.active===k));
     b.setAttribute('aria-label',plugKinds[k][0]+' plugs, '+(n??'blank')+(left?', '+spare:''));
     b.disabled=d.lit;qty.textContent=n??'–';
     extra.innerHTML=left?spare+' '+many(left,()=>svg(plugIcon(k,true),40,40)):'';
   });
   digits.setAttribute('aria-label','Number of '+plugKinds[d.active][0].toLowerCase()+' plugs');
 }
 function message(){
   help.textContent=showingHelp?'Hide help':'Help';
   help.setAttribute('aria-expanded',String(showingHelp));
   const {filled,spares}=GMQPlugs.result(d);
   const short=d.slots.some((k,i)=>k!==null&&!filled[i]);
   note.textContent=showingHelp?(d.covered?'Count one shape at a time. Tap Show marks to see your marks.':'Count one shape across each row. You can mark each one as you go.'):
      d.lit?'You finished Engine Plugs! It’s one of three tasks for your Engine Core.':
      !d.tested?'Choose a plug below the sockets. Tap how many you need.':
      short&&spares.some(Boolean)?'Some sockets are empty. Some plugs are left over.':
      short?'Which sockets still need a plug?':'Which plugs are left over?';
 }
 function paint(){
   box.classList.toggle('lit',d.lit);
   prompt.textContent=d.lit?'Every plug fits!':'How many plugs of each shape do you need?';
   light.textContent=d.lit?'Light on':'Light off';
   digits.hidden=test.hidden=help.hidden=d.lit;
   paintSockets();paintOrder();message();
   drawFurniture('engine',host.engine.roomEls.ks_engine);
 }
 paint();
}
