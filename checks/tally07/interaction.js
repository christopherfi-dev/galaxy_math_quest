(()=>{
const t=TS(),init=JSON.stringify(t);let said='',buttons=[],n=0;
function test(ok,msg){assertScenario(ok,msg);n++}
function fresh(room,keys=[]){
 Object.keys(t).forEach(k=>delete t[k]);Object.assign(t,JSON.parse(init),{room});
 widget=null;targetItem=null;leftTargets.clear();said='';buttons=[];window.draft='';tLightPre();
 for(const k of keys)tGive(k);
}
tSay=(msg,b=[])=>{said=String(msg);buttons=b;return true};tjOpen=()=>{said='panel'};
function cmd(w){w=caseWords(w); if(!caseCommand(w,tSay))tAct(w,tSay)}
function tap(k,id,verb='put'){aimAt(k,verb);caseTap(id)}
function choose(label){const b=buttons.find(o=>label.test(o[0]));test(!!b,'missing '+label+' '+JSON.stringify(buttons));b[1]()}
function result(){return [t.pocket,t.placed.map(p=>[p.thing,p.how,p.at]),t.gave.locker,!!t.planted,!!t.robotAwake,said]}
const cases=[
 ['sickbay','slippers','v:monitor','put slippers in monitor'],
 ['water','slippers','v:gadget','put slippers in gadget'],
 ['power','battery','spareBox','put battery on spare box'],
 ['galley','slippers','table','put slippers under table'],
 ['living','keycard','lockers','put key card in lockers'],
 ['greenhouse','seeds','bed1','put seeds in plant bed'],
 ['greenhouse','slippers','emptyBed','put slippers in empty bed'],
 ['sickbay','slippers','medShelf','put slippers on medicine shelf'],
 ['living','slippers','lockers','put slippers in lockers'],
 ['control','battery','drawer','put battery in drawer'],
 ['sickbay','slippers','v:tray','put slippers on tray'],
 ['living','slippers','chiefLocker','put slippers in noks locker'],
 ['galley','slippers','v:counter','put slippers on counter']
];
if(baseline){
 for(let [room,k,id,w] of cases){
  fresh(room,[k]);tap(k,id);let a=result();fresh(room,[k]);cmd(w);console.log(room,id,JSON.stringify(a),JSON.stringify(result()))
 }
 return
}
const before=oldPlaces;
const allowed={
 'listening':['','desk'], 'control':['v:greenBox drawer','v:chairs'], 'power':['spareBox',''],
 'living':['chiefLocker lockers','v:shelvesLeft v:shelvesRight bunks ravisBunk neatBunk'],
 'common':['','v:sideTable seat1 seat2 seat3 v:stools cardTable'],
 'galley':['sink fridge v:drawer','tinShelf v:counter table'], 'entry':['','bench bench2'],
 'sickbay':['cupboard sink','bed v:mattress v:trayTable medShelf v:step'],
 'food':['','shelf sortShelf v:shelfFrontLeft v:shelfFrontRight'], 'docking':['','crate welcomeCrate']
};
const fixtures=Object.entries(allowed).flatMap(([room,pair])=>pair.flatMap((ids,j)=>ids.split(' ').filter(Boolean).map(id=>[room,id,['in','on'][j]])));
let count=0;
for(const room of TROOMS){
 fresh(room);t.gave.locker=true;
 for(const sp of tHereSpots()){
  const expected=fixtures.find(v=>v[0]===room&&v[1]===sp.id)?.[2];
  test((expected||null)===tRelation(sp.id),'permission '+room+' '+sp.id);
  const k='slippers';tGive(k);tap(k,sp.id);count++;
  if(!expected){test(tHas(k)&&!t.placed.length,'Unexpected placement '+room+sp.id);continue}
  test(!tHas(k)&&t.placed.length===1&&t.placed[0].at===sp.id&&t.placed[0].how===expected,'placement '+room+sp.id);
  if(expected==='in'){caseTap(sp.id);let b=buttons.find(b=>/slippers/i.test(b[0]));test(!!b,'pickup button '+sp.id);b[1]()}
  else {const h=leftTargets.get(room)[0];test(!!h&&tapLeft(room,h.x,h.y,.5),'pickup marker '+sp.id);test(!tHas('slippers'),'no automatic pickup');choose(/^Pick up /)}
  test(tHas(k)&&t.placed.length===0,'take back '+room+sp.id)
 }
}
test(fixtures.length===39,'expected 39');
for(const [r,id,how] of before){
 fresh(r);t.placed=[{room:r,thing:'battery',at:id,how,x:null,y:null}];tPlacedDraw();
 if(how==='in'){caseTap(id);const b=buttons.find(b=>/battery/i.test(b[0]));test(!!b,'legacy inside '+r+id);b[1]()}
 else {const h=leftTargets.get(r)[0];test(!!h&&tapLeft(r,h.x,h.y,.5),'legacy on '+r+id);choose(/^Pick up /)}
 test(tHas('battery')&&!t.placed.length,'legacy '+r+id)
}
for(const [r,k,id,w] of cases){
 fresh(r,[k]);tap(k,id);let a=JSON.stringify(result().slice(0,5));
 fresh(r,[k]);cmd(w);
 if(w==='put battery on spare box'||w==='put slippers under table')test(tHas(k)&&!t.placed.length,w);
 else test(a===JSON.stringify(result().slice(0,5)),'tap vs words '+w+' '+a+JSON.stringify(result()));
}
const s=[['living','v:shelvesLeft','left shelf'],['entry','bench2','right bench'],['entry','bench','left bench'],['control','v:greenBox','green case'],['galley','v:drawer','kitchen drawer'],['power','spareBox','spare box'],['docking','crate','packing crates'],['sickbay','cupboard','cupboard'],['food','sortShelf','sorting shelf']];
for(let [r,id,words] of s){fresh(r,['battery']);cmd('put battery '+tRelation(id)+' '+words);test(t.placed[0]?.at===id,'typed '+r+id+JSON.stringify(result()))}
fresh('living',['slippers','slippers2']);cmd('put slippers in lockers');test(t.pocket.length===2&&!t.placed.length,'ambiguous pair');
cmd('put right slippers in lockers');test(t.placed[0]?.thing==='slippers2','right pair');
fresh('control',['battery']);cmd('put battery in box');test(!t.placed.length&&tHas('battery'),'ambiguous boxes');
fresh('sickbay',['slippers']);tPut('slippers',{id:'v:monitor'},'in',tSay);test(tHas('slippers')&&!t.placed.length,'unpermitted direct call');
fresh('living',['keycard']);tap('keycard','chiefLocker','use');choose(/^Leave it/);test(!tHas('battery'),'leave locker battery');caseTap('chiefLocker');choose(/^Take the battery/);test(t.gave.locker&&tHas('keycard')&&tHas('battery'),'key access');
fresh('living',['keycard']);cmd('use key card on Nok’s locker');choose(/^Take the battery/);test(t.gave.locker&&tHas('battery'),'typed key');
fresh('control');caseTap('wallChart');test(tActiveLead().job==='j4'&&!tjJ4Asked(),'chart points to board');
for(const id of ['lever','generator','v:crank']){
 fresh('power');caseTap(id);test(!tjJ4Asked()&&buttons.some(b=>b[0]==='Check power board'),'board offered at '+id);
 choose(/^Check power board/);test(TJ().seen.board0&&!tjJ4Asked()&&tCallChoices().includes('red'),'report after inspection');
}
for(const [r,id,open,item] of [['entry','suit',/^Look in/,'keycard'],['hangar','wheelBlock',/^Look behind/,'teo'],['food','behindCrates',/^Look behind/,'seeds'],['galley','tinShelf',/^Reach/,'cocoa'],['listening','underDesk',null,'ravi']]){
 fresh(r);caseTap(id);if(open)choose(open);choose(/^Leave it/);
 test(!tHas(item)&&!t.taken[item],'left '+item);caseTap(id);if(open)choose(open);choose(/^Take /);test(tHas(item),'accepted '+item);
}
test(tOfferChoices([['Take the battery']]).some(b=>b[0]==='Leave it here'),'battery choice');
test(tOfferChoices([['Open the drawer']]).some(b=>b[0]==='Not now'),'decline open');
fresh('control');caseTap('drawer');choose(/^Open/);choose(/^Leave everything/);
test(!t.found.ada&&!tHas('ruler')&&!tHas('pens'),'decline drawer');
caseTap('drawer');choose(/^Open/);choose(/^Take the pens/);
test(!tHas('ruler')&&!t.found.ada&&tHas('pens'),'only pens');
caseTap('drawer');choose(/^Open/);choose(/^Take Ada/);caseTap('drawer');choose(/^Leave it/);
test(!tHas('ruler')&&tHas('ada'),'leave ruler');
caseTap('drawer');choose(/^Take the ruler/);caseTap('drawer');
test(tHas('ruler')&&!buttons.some(b=>/^Take/.test(b[0])),'ruler once');
fresh('control',['suit']);tap('suit','drawer');test(tHas('suit')&&!t.placed.length,'suit size');
fresh('galley',['battery']);aimAt('battery','put');clearPick();test(targetItem===null&&tHas('battery'),'cancel');
fresh('greenhouse',['seeds']);tap('seeds','emptyBed');test(t.planted&&!tHas('seeds'),'plant');
fresh('greenhouse',['seeds']);cmd('plant apple seeds');test(t.planted&&!tHas('seeds'),'typed plant');
fresh('fuel',['battery']);tap('battery','robot','use');test(t.found.mop&&!t.robotAwake&&tHas('battery'),'meet Mop before waking');tap('battery','robot','use');test(t.robotAwake&&!tHas('battery'),'wake Mop');
fresh('fuel',['battery']);t.found.mop=true;cmd('put battery in Mop');test(t.robotAwake&&!tHas('battery'),'typed Mop');
fresh('observatory',['slippers']);tap('slippers','chief','use');test(tHas('slippers'),'use cannot give');
tap('slippers','chief','give');test(!tHas('slippers')&&t.gaveThings.slippers,'explicit gift');
fresh('observatory',['slippers']);cmd('give slippers to Nok');test(!tHas('slippers')&&t.gaveThings.slippers,'typed gift');
fresh('observatory',['slippers']);cmd('give slippers to table');test(tHas('slippers'),'false recipient');
fresh('common',['ada']);tap('ada','cardTable');test(!t.placed.length&&tHas('ada')&&/slot/i.test(said),'Nok game');
fresh('control',['firstaid']);tap('firstaid','drawer');test(tHas('firstaid')&&!t.placed.length,'protected kit');
fresh('entry',['battery']);tap('battery','bench2');test(!tPlacedAt('bench','on').length,'bench alias');
fresh('control',['pens']);let pick=invAll().find(i=>i.id==='tp:pens');test(!!pick.put&&!pick.give,'inventory controls');pick.put();test(targetItem?.verb==='put'&&targetItem.k==='pens','inventory selector');caseTap('drawer');test(!tHas('pens')&&t.placed[0]?.at==='drawer','Put via bag');
fresh('control',Object.keys(TPOCKET).filter(k=>k!=='leaf'));
const inv=invAll().filter(i=>i.w==='tally');
let badNames=inv.filter(i=>tResolveCarried(i.name.toLowerCase().split(' '))!==i.id.slice(3));
test(badNames.length===0,'full names '+badNames.map(i=>i.name).join(', '));
const coverage=[];
for(let [room,id,rel] of fixtures){
 fresh(room,['battery']);t.gave.locker=true;
 const command='put battery '+rel+' '+tVThe(id);
 cmd(command);test(t.placed.length===1&&t.placed[0].at===id&&t.placed[0].how===rel,'typed '+room+' '+id+' '+command+' '+JSON.stringify(result()));
 coverage.push({room:TNAME[room],target:id,rel,name:tVThe(id),command})
}
for(let i of inv){
 let key=i.id.slice(3);fresh('living',Object.keys(TPOCKET).filter(k=>k!=='leaf'));t.chief='free';tLightPre();
 cmd('put '+i.name+' in lockers');
 test(t.placed.length===1&&t.placed[0].thing===key,'typed item '+key+' '+i.name+' '+said)
}
fresh('galley',['cup']);t.cupTaken=true;caseTap('table');test(!said.includes('cup is left'),'mug disappeared');
fresh('living',['slippers','slippers2']);tap('slippers2','v:shelvesRight');caseTap('v:shelvesRight');test(!said.includes('Both are empty')&&said.includes('right bunks'),'shelf state');
fresh('common',['keycard']);cmd('put key card on card table');test(!t.jobs.table&&t.placed[0]?.thing==='keycard','key card is not a playing card');
emit('coverage.json',coverage)

// Exercise the actual dock and inventory callbacks with a small in-memory DOM.
const old=document,els=new Map(),uiButtons=new Map();
const element=id=>{
 if(!els.has(id))els.set(id,new Proxy({dataset:{},innerHTML:'',textContent:'',value:'',style:{},classList:old.body.classList,hidden:false,querySelectorAll(){return []}}, {get(o,k){return k in o?o[k]:old[k]}}));
 return els.get(id)
};
document=new Proxy({getElementById:element,body:element('body'),querySelectorAll(sel){
 if(sel==='#toy [data-iv]')return [...uiButtons.values()];return []
}}, {get(o,k){return k in o?o[k]:old[k]}});
toy=html=>{uiButtons.clear();for(const m of html.matchAll(/data-iv="(\w+)"/g))uiButtons.set(m[1],{dataset:{iv:m[1]}})};
closeToy=()=>{widget=null};setPlace=()=>{};READ.open=false;
touchDock();
fresh('power',['battery']);$('packBtn').onclick();test(widget?.kind==='inv','dock opens bag');
invOpen('tp:battery');
test([...uiButtons.keys()].join(',')==='look,use,put,drop','inventory verbs and order');
uiButtons.get('put').onclick();test(!widget&&targetItem?.k==='battery'&&targetItem.verb==='put'&&!$('aim').hidden,'put targets');
$('packBtn').onclick();test(!targetItem&&$('aim').hidden,'Bag clears old selection');
invOpen('tp:battery');uiButtons.get('put').onclick();caseTap('spareBox',true);
test(t.placed[0]?.at==='spareBox'&&!targetItem&&!tHas('battery'),'actual put callback');
fresh('observatory',['slippers']);invOpen('tp:slippers');test(uiButtons.has('give'),'give nearby');uiButtons.get('give').onclick();test(!tHas('slippers')&&t.gaveThings.slippers,'Nok receives gift from Bag');
document=old;

console.log('Verified',count,'non-exit taps,',fixtures.length,'placement targets,',before.length,'legacy placement records,',inv.length,'Bag names and targeted action tests.',n,'assertions.');
})();
