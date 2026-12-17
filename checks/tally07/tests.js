(()=>{
const A=GMQRooms,t=TS(),initial=JSON.stringify(t),data={rooms:[],finds:[],floor:[],covers:[],containers:[],loose:[],live:[],slippers:[]};
let speech,buttons,dialog;
const blank=()=>{speech='';buttons=[];dialog=false};
function fresh(room,late=false){
 Object.keys(t).forEach(k=>delete t[k]);Object.assign(t,JSON.parse(initial),{room});
 if(late)Object.assign(t,{chief:'free',power:true,lit:true,charged:true,doorsOpen:true}); 
 widget=null;targetItem=null;leftTargets.clear();blank(); tLightPre()
}
tSay=(msg,b=[])=>{speech=String(msg);buttons=b;return true};tjOpen=()=>{dialog=true};
const labels=()=>buttons.map(b=>b[0]);
function acceptPickup(){
 const b=buttons.find(b=>/^(Pick up|Take) /.test(b[0]));
 if(!b||!buttons.some(b=>b[0]==='Leave it here'))throw Error('No choice '+labels().join(','));
 b[1]();return true;
}
const probe=(x,y)=>A.probe([x,y])||'none',norm=s=>s.replace(/^@/,'');
const errors=[];
function access(room,id,late=false,thing=false){
 fresh(room,late);
 try{const called=caseTap(id,thing);return {speech,buttons:labels(),dialog,called}}
 catch(e){errors.push([room,id,e.message]);return {error:e.message,buttons:[]}}
}
for(let room of TROOMS){
 fresh(room);const R=A.ROOMS[room],spots=R.spots;
 const r={room,name:R.name,spots:[],vis:[],sprites:[]};data.rooms.push(r);
 for(let s of spots){
 const a={id:s.id,box:s.box,stand:s.stand,exit:s.exit?.to,when:!!s.when,states:[]};
 for(let late of [false,true]){
  fresh(room,late);
  const [x,y,X,Y]=s.box,cx=(x+X)/2,cy=(y+Y)/2,center=probe(cx,cy),hits={};
  for(let i=0;i<17;i++)for(let j=0;j<17;j++){let h=probe(x+(X-x)*(i+.5)/17,y+(Y-y)*(j+.5)/17);hits[h]=(hits[h]||0)+1}
  const pct=Math.round(((hits[s.id]||0)+(hits['@'+s.id]||0))*1000/289)/10;
  const result=s.exit?{buttons:[]}:access(room,s.id,late);
  a.states.push({center,hits,pct,...result});
 }
 r.spots.push(a)
 }
 fresh(room);
 for(let item of TVIS[room]){
  const id='v:'+item.id,key=room+'.'+item.id,target=spots.find(s=>s.id===id)?.id || TVSYNTO[key] ||spots.find(s=>s.id===item.existing)?.id;
  const part=tVisParts().find(s=>s.id===id),[x,y,X,Y]=item.box;
  const center=probe((x+X)/2,(y+Y)/2);
  r.vis.push({id:item.id,label:item.words[0],carry:item.carry,box:item.box,target,part:!!part,center,says:item.says,cover:TVCOVK[key]});
 }
 for(let [k,u] of Object.entries(TTHINGS))if(u.room===room){
  const center=probe(u.x,u.y-A.depthH(R,u.y,u.h/300)/2);
  r.sprites.push({id:k,center,shown:!t.taken[k],img:u.img})
 }
 for(let f of TVFINDS[room]||[])if(f.k){
 const ids=f.at.flatMap(i=>[i,'v:'+i]).filter(i=>spots.some(s=>s.id===i)||r.vis.some(v=>v.id===i.slice(2)&&v.part));
 for(let id of ids){
  let late=!!f.when;
  const tap=access(room,id,late);
  let B=buttons.find(b=>b[0].toLowerCase().startsWith('look '+f.prep));
  let viaButton=false, viaLook=false,info='';
  try{if(B){B[1]();acceptPickup();viaButton=tHas(f.k)}fresh(room,late);
  const sp=spots.concat(tVisParts()).find(s=>s.id===id);tLookAt(f.prep,{spot:sp},tSay);acceptPickup();viaLook=tHas(f.k);info=speech}
  catch(e){errors.push([room,id,e.message])}
  data.finds.push({room,id,item:f.k,prep:f.prep,viaButton,viaLook,info,labels:tap.buttons,part:!spots.some(s=>s.id===id)})
 }
 }
 for(let s of spots.filter(s=>!s.exit)){
  fresh(room);t.gave.locker=true;tGive('slippers');applyItem('slippers','put',s.id);
  if(t.placed.length){
   const how=t.placed[0].how;
   const shown=leftTargets.get(room).length;
   blank();try{caseTap(s.id);data.containers.push({room,id:s.id,how,shown,speech,buttons:labels(),dialog})}catch(e){errors.push([room,s.id,e.message])}
  }
  if(TLOOSE[s.id]){
   const k=TLOOSE[s.id].k;fresh(room);
   const name=tSName(s.id)||s.id; tDo(('take '+name).toLowerCase().split(' '),tSay);
   data.loose.push({room,id:s.id,k,name,speech,taken:tHas(k),gone:!!t.gone?.[s.id]});
  }
 }
}
for(let [code,k] of Object.entries(TVCOVK)){
 const [room,id]=code.split('.');fresh(room);caseTap('v:'+id);
 const b=buttons.find(b=>/^Take /i.test(b[0]));if(b)b[1]();
 const taken=tHas(k),gone=tVisGone('v:'+id),msg=speech;caseTap('v:'+id);
 data.covers.push({room,id,k,button:b?.[0],taken,gone,msg,revisit:speech});
}
for(let k of Object.keys(TPOCKET)){
 fresh('living');if(k==='leaf')XY().bag=1;else tGive(k);
 tPut(k,null,null,tSay);
 const placed=t.placed.length;
 const locked=speech;
 const saved=JSON.stringify(t.placed);
 t.room='common';tPlacedDraw();t.room='living';t.placed=JSON.parse(saved);tPlacedDraw();
 const h=leftTargets.get('living')?.[0],picked=h&&tapLeft('living',h.x,h.y,0.5)&&acceptPickup();
 data.floor.push({k,placed,locked,picked,bag:k==='leaf'?XY().bag:tHas(k),rem:t.placed.length})
}
fresh('living');
for(let k of ['slippersLeft','slippersRight']){
 caseTap('v:'+k);buttons.find(b=>/^Take /.test(b[0]))[1]();
}
for(let k of ['slippers','slippers2']){
 t.room='living';tPut(k,null,null,tSay);t.room='common';tPlacedDraw();t.room='living';tPlacedDraw();const h=leftTargets.get('living')[0];tapLeft('living',h.x,h.y,.5);acceptPickup();
 t.room='observatory';applyItem(k,'give','chief');data.slippers.push({k,speech,bag:t.pocket.slice(),given:t.gaveThings?.[k]});
}
data.behavior={};const e=data.behavior;
fresh('observatory',true);e.nok={location:TTHINGS.chief.room,hit:probe(1410,653)};if(e.nok.hit==='chief')caseTap('chief');e.nok.text=speech;
fresh('power');caseTap('spareBox',true);buttons[0][1]();applyItem('battery','put','spareBox');t.room='living';t.room='power';caseTap('spareBox',true);
e.box={text:speech,labels:labels(),markers:leftTargets.get('power')?.length};buttons.find(v=>/battery/i.test(v[0]))?.[1]();e.box.touch=tHas('battery');if(!e.box.touch)caseCommand('take battery',tSay);e.box.end=tHas('battery');
fresh('docking');caseTap('welcomeCrate');buttons[0][1]();t.room='living';tPut('handbook',null,null,tSay);t.room='docking';caseTap('welcomeCrate');e.book={text:speech,labels:labels()};buttons.find(b=>/Take the Handbook/i.test(b[0]))?.[1]();e.book.count=Number(tHas('handbook'))+t.placed.filter(p=>p.thing==='handbook').length;
e.look=[];
for(let o of data.finds.filter(o=>!o.part)){
 fresh(o.room,o.item==='sock');READ.open=false;window.draft='look '+o.prep;
 try{caseTap(o.id);if(tHas(o.item))throw Error('auto pickup '+o.item);
 buttons.find(b=>b[0]==='Leave it here')[1]();caseTap(o.id);acceptPickup();e.look.push([o.room,o.id,o.item,t.pocket.slice()])}catch(err){errors.push([o.room,o.id,err.message])}window.draft='';
}
fresh('hangar',true);t.lit=false;e.glow=[probe(945,335),probe(530,750)];
fresh('fuel',true);t.robotAwake=true;t.robotRoom='living';e.gap=probe(1540,760);
e.recover=[];
for(let c of data.containers.filter(c=>c.how==='in')){
 fresh(c.room);t.gave.locker=true;tGive('slippers');applyItem('slippers','put',c.id);
 t.placed=JSON.parse(JSON.stringify(t.placed));tPlacedDraw();blank();caseTap(c.id);let b=buttons.find(v=>/slippers/i.test(v[0]));if(b)b[1]();
 e.recover.push([c.room,c.id,tHas('slippers')&&t.placed.length===0])
}

e.direct=[];
for(const [room,id,x,y,key] of [
 ['listening','v:deskDrawers',888,525,'headphones'],['listening','v:deskDrawers',1115,525,'headphones'],
 ['power','v:spool',1720,645,'goggles'],['engine','v:wallBoxes',1572,370,'rag']
]){
 fresh(room);const hit=probe(x,y),sp=tVisParts().find(s=>s.id===id);let path=A.findPath(A.ROOMS[room],A.ROOMS[room].spots.find(s=>s.exit).stand,sp.stand);
 if(hit===id){caseTap(hit);buttons.find(b=>/^Look /.test(b[0]))?.[1]();acceptPickup()}
 e.direct.push([room,id,hit,key,tHas(key),!!path])
}
e.safe=[];
for(const [room,id,x,y] of [
 ['listening','underDesk',1000,525],['listening','radio',990,448],['listening','dish',1000,200],
 ['power','board',960,225],['power','coils',1670,440],['engine','ladder',760,355],
 ['engine','engine',1190,360],['engine','speakingPipe',900,535],['common','cardTable',605,698],
 ['observatory','telescope',987,412],['docking','book',750,361]]){
 fresh(room);const hit=probe(x,y);e.safe.push([room,id,hit,x,y])
}
fresh('food',true);e.newChief=probe(TTHINGS.chief.x,TTHINGS.chief.y-80);
fresh('observatory');e.oldChief=probe(1390,580);
fresh('living'); tGive('slippers');tGive('slippers2');applyItem('slippers','put','lockers');applyItem('slippers2','put','lockers');caseTap('lockers');
const second=buttons.find(b=>/right bunks/i.test(b[0]));e.multi={labels:labels()};if(second)second[1]();e.multi.left=t.placed.map(p=>p.thing);e.multi.bag=t.pocket.slice();
fresh('control');tGive('battery');applyItem('battery','put','drawer');caseTap('drawer');buttons.find(b=>b[0]==='Keep looking')?.[1]();e.resume=labels();
fresh('power');tGive('battery');applyItem('battery','put','spareBox');caseTap('spareBox');let repeat=buttons.find(b=>/battery/i.test(b[0])); if(repeat){repeat[1]();repeat[1]();e.twice=t.pocket.slice()}
fresh('living');tGive('handbook');tPut('handbook',null,null,tSay);t.room='docking';caseCommand('take handbook',tSay)||tAct('take handbook',tSay);e.typedDuplicate=tHas('handbook');
fresh('observatory');e.protected=[];tGive('firstaid');tPut('firstaid',null,null,tSay);e.protected.push(tHas('firstaid'));t.chief='free';tPut('firstaid',null,null,tSay);const med=leftTargets.get('observatory')[0];e.protected.push(!!med&&tapLeft('observatory',med.x,med.y,.5)&&acceptPickup()&&tHas('firstaid'));

data.errors=errors;emit('object-data.json',data);
console.log(errors.slice(0,12),data.slippers);
})()
