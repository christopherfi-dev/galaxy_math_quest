(()=>{
let els={},bars=[],screen='',desk='',taps=null;
const old=document,el=id=>els[id]||(els[id]={value:'',style:{},innerHTML:'',textContent:'',setAttribute(a,b){this[a]=b},classList:{add(){},remove(){},toggle(){}},querySelector:q=>q==='svg'?svg:el(q),querySelectorAll:()=>[],remove(){},appendChild(){},addEventListener(){}});
const svg={querySelectorAll:sel=>bars,createSVGPoint:()=>({matrixTransform(){return this}}),getScreenCTM:()=>({inverse(){return 0}})};
document=new Proxy({getElementById:el},{get(o,k){return k in o?o[k]:old[k]}});
tjOpen=(a,b)=>{els={};screen=a;desk=b;bars=Array.from(a.matchAll(/data-t="([pb]\d+)"/g),m=>({dataset:{t:m[1]}}))};tjTaps=f=>{taps=f};
TALLY.api=null;tjClose=()=>{};tSay=s=>{};say=tSay;save=()=>{};card=()=>{};
const t=TS(),init=JSON.stringify(t),press=id=>el(id).onclick();
const fresh=seed=>{Object.keys(t).forEach(k=>delete t[k]);Object.assign(t,JSON.parse(init),{seed,room:'power',power:true});return TJ()};
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const enter=(v,id='tjn')=>{el(id).value=String(v);el(id).oninput?.()};
const submit=(v,id='tjok')=>{enter(v);press(id)};
const clone=x=>JSON.parse(JSON.stringify(x));
const count={};let topic;
const check=(ok,msg)=>{if(!ok)throw Error(topic+' '+msg);count[topic]=(count[topic]||0)+1};
toy=html=>{desk=html};
topic='Report';
{
 const j=fresh(1);t.power=false;t.found={pilot:true,voltara:true};
 const hasPilot=()=>{let opts;tSay=(_,o)=>{opts=o};tReport07();return opts.some(o=>o[0].includes('pilot'))};
 check(!hasPilot()&&!tjPullNotes(),'back pages only');
 j.done.j3=true;check(!hasPilot(),'shuttle alone');
 tFile07('pilot','');check(!j.report07,'premature submission');
 tFile07('idea','');check(j.report07==='idea','allow a theory');
 t.gave={};tChiefGift('cocoa');t.jobs=clone(t.jobs);
 check(tPilotHeard()&&hasPilot()&&tjPullNotes()&&tCallChoices().includes('report07'),'Nok shares the warning');
 tSay=()=>{};
}
topic='J2';
{
const j=fresh(1),v=tjPilots();j.j2={step:'ask',tries:0,stamps:[1,1,0,0,0,0],tally:[2,2,0,0,0,0]};
tjJ2Start();check(j.j2.step==='tally'&&j.monthlyLog.step==='ask','keep old monthly record separate');
j.j2={byPilot:true,step:'ask',tries:0,stamps:v.visits.map(n=>n/2),tally:v.visits};tjJ2();press('pilot'+v.leader);
t.jobs=clone(t.jobs);tjJ2Start();const n=v.visits[v.leader];
submit(n/2,'callPilot');check(!TJ().done.j2&&el('tjmsg').textContent.includes('stamps'),'no halves');
submit('-'+n,'callPilot');check(!TJ().done.j2,'negative input');
submit(n,'callPilot');check(TJ().done.j2&&tPilotHeard()&&TJ().j2.call.visits===n,'accepted correct');
const total=S.log.length;tjJ2Start();check(S.log.length===total,'no duplicate');
}
topic='J3';
{
const j=fresh(1),v=tjNums(),i=v.pull;tjJ3Start();press('sendLog');check(!j.done.j3,'blank');
for(const k of ['long','short','drift']){const z=v.kinds.indexOf(k);press('tjd'+z);enter(v.fuel[z],'logFuel');enter(v.dist[z],'logKm');press('sendLog');check(!j.done.j3&&el('tjmsg').textContent.length>8,'other day '+k)}
press('tjd'+i);enter(v.fuel[i]-10,'logFuel');enter(v.dist[i],'logKm');press('sendLog');check(!j.done.j3,'fuel');
enter(v.fuel[i],'logFuel');enter(v.dist[i]+10,'logKm');press('sendLog');check(!j.done.j3,'distance');
t.jobs=clone(t.jobs);tjJ3Start();check(el('logKm').value===String(v.dist[i]+10)&&el('logFuel').value===String(v.fuel[i])&&el('tjd'+i)['aria-pressed']==='true','resumed');
enter(v.dist[i],'logKm');press('sendLog');check(TJ().done.j3&&same(tjNums(),v)&&TJ().logRead.fuel===v.fuel[i],'success');
}
topic='J4';
{
const j=fresh(1);j.asked4=true;j.diag=true;t.power=false;tjChart();press('tjdone');check(el('tjmsg').textContent.includes('record')&&!j.j4.chartOk,'no notes');tjWarm().temp.forEach((v,i)=>bars[i].onclick({stopPropagation(){},clientY:280-250*v/36}));press('tjdone');check(!j.j4.chartOk,'no notes but bars correct');
tjWarm().temp.forEach((v,i)=>j.rec[i]=v);j.rec[0]+=2;press('tjdone');check(!j.j4.chartOk,'wrong note');j.rec[0]-=2;press('tjdone');check(j.j4.chartOk,'correct all');
const i=tjWarm().bad,room=TJROOMS[i][1];t.room=room;tjTherm(room);for(let n=0;n<tjWarm().off+1;n++)press(tjWarm().hot?'tjdown':'tjup');press('tjset');tPowerBack=()=>{};tjLever();console.log('record',S.log.at(-1).result);check(j.done.j4,'heater');
}
topic='J5';
{
const j=fresh(1);j.asked56=true;tjJ5Start();const v=tjNums2(),tap=(b,val)=>bars[b].onclick({stopPropagation(){},clientY:342-312*val/100});
tap(0,10);tap(1,10);for(const val of [10,30,40]){tap(2,val);check(same(j.j5.bars,[30,30,90,60,70]),'third '+val)}
press('tjdone');check(j.j5.step==='set','short of power');tap(1,80);tap(2,10);press('tjdone');check(j.j5.step==='ask','valid');submit(120);check(!j.done.j5,'wrong units');submit(110);check(j.done.j5,'approved');
for(const step of ['set','ask']){
 const k=fresh(1);k.asked56=true;k.j5={bars:[30,30,30,30,30],step,tries:4};tjJ5Start();check(same(k.j5.bars,v.power)&&k.j5.step==='set'&&k.j5.tries===4,'old invalid save '+step)
}
const y=fresh(1);y.asked56=true;y.j5={bars:[30,40,30,60,70],step:'ask',tries:1};tjJ5Start();check(y.j5.step==='ask','legal old checkpoint');submit(110);check(y.done.j5,'saved success')
}
topic='J6';
{
const j=fresh(1);S.mode='tally';j.asked6=true;tjJ6Start();j.j6.pos=tjNums2().order.length;taps('ta0');taps('ta2');press('tjagain');check(same(j.j6.tally,[1,0,1,0])&&j.j6.pos===1,'replay');press('tjclear');check(same(j.j6.tally,[0,0,0,0])&&j.j6.pos===0,'clear');press('tjdone');check(j.j6.step==='tally','incomplete');
}
topic='J7';
{
const j=fresh(1);j.askedC=true;t.chief='free';tjJ7Start();
const s=j.j7,v=tjNums3(),group=i=>TFOOD[v.packs[i]][1],peer=v.packs.findIndex((p,i)=>i>0&&group(i)===group(0));
taps('p0');taps('b'+group(0));taps('p'+peer);taps('q0');check(s.bin[peer]===group(0)&&s.bin[0]===group(0)&&s.sel===-1,'drop on food');taps('q0');check(s.bin[0]===-1&&s.bin[peer]===group(0),'undo');
for(let i=0;i<8;i++)if(s.bin[i]<0){taps('p'+i);taps('b'+group(i))}
press('tjdone');check(s.step==='time'&&s.bin.every(x=>x===-1),'complete group');
for(let i=0;i<8;i++){const bin=v.months[i]<4?0:1,occupied=s.bin.indexOf(bin);taps('p'+i);taps(occupied<0?'b'+bin:'q'+occupied)}
check(s.bin.every((b,i)=>b===(v.months[i]<4?0:1)),'drop on date bins');press('tjdone');check(j.done.j7&&j.asked9,'complete date');
}
topic='J9';
{
const j=fresh(1);j.done.j7=true;tjJ9Start();const v=tjNums3(),trial=tjCheckFresh(v);check(j.j9.step==='date','initial');for(const val of ['-5',trial.limit+1,trial.limit-1]){submit(val);check(j.j9.step==='date','wrong answer '+val)}t.jobs=clone(t.jobs);tjJ9Start();submit(trial.limit);
check(TJ().j9.step==='plan','whole crate after expiry');
submit(trial.rate*5);check(TJ().j9.step==='plan','reject just one month');
submit(trial.rate*15);check(TJ().j9.step==='remaining','group total');
t.jobs=clone(t.jobs);tjJ9Start();submit(trial.rate*15-trial.limit);
const s=TJ().j9;check(s.step==='pack'&&s.n[0][trial.j]===trial.limit,'loaded');delete s.dateCheck;t.jobs=clone(t.jobs);tjJ9Start();check(TJ().j9.step==='pack'&&TJ().j9.n[0][trial.j]===trial.limit,'legacy partial');
}
topic='J10';
{
const h=fresh(66);h.asked1011=true;tjJ10Start();for(const n of ['-9','+9','9.', 'b9','']){submit(n);check(!h.done.j10,'bad input '+n)}submit('9');check(h.done.j10,'9');
}
topic='J14';
{
const h=fresh(2),w=tjWarm(),p=tjWaterPlan(w);t.room='greenhouse';tjJ14Start();submit(p.day);submit(w.cans);
check(h.j14.stage==='reserve'&&tjWatered(),'reserve after watering');
submit(p.day);check(h.j14.stage==='reserve','one day short');
t.jobs=clone(t.jobs);tjJ14Start();submit(2*p.day);
check(TJ().j14.stage==='tank'&&h.j14.initialWater===p.stored,'locked tank');
t.jobs=clone(t.jobs);tjJ14Start();check(same(tjWaterPlan(w),p),'resumed');submit(p.add);check(TJ().done.j14,'complete');
const j=fresh(2);t.room='greenhouse';j.j14={stage:'tank',tries:1,miss:0};tjJ14Start();check(tjWaterPlan(w).stored===p.day-w.each,'legacy fill');submit(p.day+w.each);check(j.done.j14,'old completion');
}
topic='J12';
{
 const j=fresh(67);j.asked12=true;t.room='hangar';
 j.j12={notes:[null,10,null],full:[1,0,1],tries:0};
 tjGauges();check(desk.includes('Old note')&&j.j12.notes[1]===null,'recheck ambiguous note');
 submit(10);check(j.j12.readings[1]===10,'reading');
 submit(10);check(j.j12.notes[1]===null,'reading is not a top-up');
 submit(40);check(j.j12.notes[1]===40,'saved top-up');
 t.jobs=clone(t.jobs);t.room='fuel';tjPump();
 check(desk.includes('holds 50 L')&&desk.includes('10 L inside')&&desk.includes('40 L'),'pump facts');
 for(const val of ['-40','+40','4.0','x40','',10,50]){
  enter(val,'tjp1');press('tjgo');check(!TJ().done.j12&&same(TJ().j12.full,[1,0,1]),'no refill '+val);
 }
 enter(40,'tjp1');press('tjgo');check(TJ().done.j12,'fill backup');
}
topic='J15';
{
 const j=fresh(1);j.table=true;t.room='common';tjJ15Start();press('tjteo');
 for(const n of ['-4','x4','+4','4.','',3]){submit(n);check(!j.done.j15,'invalid '+n)}
 submit(4);check(j.done.j15,'correct difference');
}
console.log(count);
})()
