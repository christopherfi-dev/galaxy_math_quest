(()=>{
const t=TS(),init=JSON.stringify(t);
let count=0,seen=0,repeats=0;
function test(ok,msg){assertScenario(ok,msg);count++}
const empty=()=>[Array(8).fill(0),Array(8).fill(0)];
function fixture(v,mode){
  const n=empty();
  for(let g=0;g<4;g++){
    const f=v.packs.findIndex(p=>TFOOD[p][1]===g && TFOOD[p][2]),l=v.packs.findIndex(p=>TFOOD[p][1]===g && !TFOOD[p][2]);
    const per=v.rate[g]*5;
    const use=mode==='low'?6*per-v.stock[l]:mode==='high'?Math.min(v.stock[f],v.months[f]*per):mode==='fresh'?3*per:0;
    n[0][f]=use;n[0][l]=3*per-use;n[1][l]=3*per;
  }
  return {n,tally:[v.need.slice(),v.need.slice()]};
}
for(let seed=1;seed<=2000;seed++){
 t.seed=seed;
 const v=tjNums3(),a=fixture(v,'low'),b=fixture(v,'high'),only=fixture(v,'long');
 test(tj9Plan(v,a).ok&&tj9Plan(v,b).ok,'boundaries '+seed);
 test(a.n[0].some((x,j)=>x!==b.n[0][j]),'distinct plans '+seed);
 test(!tj9Plan(v,only).ok&&tj9Limits(v,only).length===3,'no all-long plan '+seed);
 test(!tj9Plan(v,fixture(v,'fresh')).ok,'no all-fresh first '+seed);
 // Keep the tally accurate, swap one long carton for one more perishable carton.
 const k=v.packs.findIndex((p,j)=>TFOOD[p][2]&&v.months[j]<3&&v.stock[j]>b.n[0][j]);
 if(k>=0){
   const g=TFOOD[v.packs[k]][1],l=v.packs.findIndex(p=>TFOOD[p][1]===g&&!TFOOD[p][2]);
   b.n[0][k]++;b.n[0][l]--;
   const plan=tj9Plan(v,b);
   test(!plan.ok&&plan.lines.some(x=>x.includes('spoil'))&&plan.lines.some(x=>x.includes('short of'))&&!tj9Limits(v,b).length,'expiry without stock error '+seed);
   seen++;
 }
 // Second crate cannot borrow from the first. An expired carton cannot feed anyone.
 const f=v.packs.findIndex(p=>TFOOD[p][2]),gi=TFOOD[v.packs[f]][1],j=v.packs.findIndex(p=>TFOOD[p][1]===gi&&!TFOOD[p][2]);
 a.n[1][f]++;a.n[1][j]--;
 const report=tj9Plan(v,a);
 test(!report.ok&&report.lines.some(x=>x.includes('Month 4')&&x.includes('expired')),'expired on opening '+seed);
 const w=tjWarm(),p=tjWaterPlan(w);
 test(w.cans>=2&&w.cans*w.can===w.beds*w.each&&p.stored>0&&p.add+p.stored===2*w.beds*w.each,'water quantities '+seed);
 const samePilots=(a,b)=>JSON.stringify(a)===JSON.stringify(b),x=tjNums(),pilots=tjPilots(),max=Math.max(...pilots.visits);
 test(pilots.visits.filter(n=>n===max).length===1&&pilots.visits[pilots.leader]===max,'unique pilot '+seed);
 test(pilots.visits.every((n,i)=>n%2===0&&n<=10&&pilots.entries.filter(k=>k===i).length===n),'pilot totals '+seed);
 test(pilots.pages===Math.ceil(pilots.entries.length/6)&&samePilots(pilots,tjPilots()),'stable pages '+seed);
 test(x.visits.every((n,i)=>x.book.filter(r=>r[0]===i).length===n&&n%2===0)&&x.visits.indexOf(0)===x.stop,'log '+seed);
 if(x.book.some(([m,d,k])=>x.book.some(([m1,d1,k1])=>m===m1&&d!==d1&&k===k1)))repeats++;
}
TALLY.api=null;let ui={},desk='',screen='',taps,said='',cards=0;
const old=document, el=id=>ui[id]||(ui[id]={id,value:'',style:{},setAttribute(k,v){this[k]=v},classList:{toggle(){}},querySelector:el});
document=new Proxy({getElementById:el},{get(o,k){return k in o?o[k]:old[k]}});
toy=html=>{desk=html};tjOpen=(a,b)=>{ui={};screen=a;desk=b};tjTaps=f=>{taps=f};
tjClose=()=>{};tSay=s=>{said=s};say=tSay;save=()=>{};card=()=>{cards++};
function fresh(){Object.keys(t).forEach(k=>delete t[k]);Object.assign(t,JSON.parse(init),{seed:1,room:'greenhouse'});return TJ()}
function number(id,n){const x=el(id);x.value=String(n);x.oninput?.()}
const press=id=>el(id).onclick(),submit=n=>{number('tjn',n);press('tjok')};
let J=fresh();tjJ2Start();
const v=tjPilots();
test(screen.includes('Pilot')&&screen.includes('Landing'),'headers');
taps('read1');test(J.j2.tally.every(n=>!n)&&J.j2.read[1],'tick is separate');
taps('read1');test(!J.j2.read[1],'undo tick');
taps('ta0');taps('tm0');press('tjdone');test(J.j2.step==='tally'&&J.j2.tries===1,'wrong tally');
v.entries.forEach((pilot,i)=>{if(i&&i%6===0)taps('tjnext');taps('ta'+pilot)});
press('tjdone');test(J.j2.step==='graph','tally pass');
press('tjdone');test(J.j2.step==='graph','reject blank graph');
v.visits.forEach((n,i)=>{for(let k=0;k<n/2;k++)taps('sa'+i)});
press('tjdone');test(J.j2.step==='ask','graph pass');
press('pilot'+(v.leader+1)%4);test(!J.done.j2&&J.j2.chosen==null,'wrong pilot');
press('pilot'+v.leader);const visits=v.visits[v.leader];number('tjn',visits/2);press('callPilot');test(!J.done.j2&&el('tjmsg').textContent.includes('stamps'),'key feedback');
press('rethink');test(J.j2.chosen==null,'reselect pilot');press('pilot'+v.leader);
number('tjn',visits);press('callPilot');test(J.done.j2&&J.j2.call.name===T_PILOTS[v.leader],'pilot contacted');
J=fresh();J.done.j7=true;tjJ9Start();test(J.j9.step==='date','date');const initial=tjCheckFresh(tjNums3());submit(initial.limit);
test(J.j9.step==='plan','bridge to three months');submit(initial.rate*15);submit(initial.rate*15-initial.limit);
const food=tjNums3(),s=J.j9,good=fixture(food,'low'),l=food.packs.findIndex(p=>TFOOD[p][0]==='Canned tuna');
number('tjq'+l,15);taps('c1');number('tjq'+l,15);press('tjdone');
test(s.step==='pack'&&el('shelf'+l).textContent==='5 over'&&el('tjmsg').textContent.includes('25'),'live shelf and blocked overdraw');
for(let c of [0,1]){taps('c'+c);good.n[c].forEach((x,j)=>number('tjq'+j,x))}
press('tjdone');
for(let c of [0,1])food.need.forEach((x,g)=>number('tjt'+c+g,x));
number('tjt00',0);press('tjdone');test(s.step==='tally','bad count');
number('tjt00',food.need[0]);press('tjback');taps('c0');number('tjq'+l,good.n[0][l]-1);press('tjdone');
test(s.tally.flat().filter(x=>x==null).length===1&&s.tally[0][2]===null,'only changed tally cleared');
number('tjt02',food.need[2]-1);press('tjdone');test(s.step==='trip'&&screen.includes('short of protein')&&!desk.includes('tjwin'),'short month');
tjJ9Win();test(!J.done.j9,'no seal on old invalid preview');
press('tjback');number('tjq'+l,good.n[0][l]);press('tjdone');number('tjt02',food.need[2]);press('tjdone');
test(s.step==='trip'&&desk.includes('tjwin'),'seal available');s.tally[0][0]++;tjJ9Win();test(!J.done.j9,'stale count');s.tally[0][0]--;tjJ9Win();tjJ9Win();test(J.done.j9&&cards===1,'seal once');
J=fresh();tjJ14Start();
const w=tjWarm(),p=tjWaterPlan(w);
submit(-1);submit(p.day-1);test(!tjWatered()&&J.j14.tries===1,'invalid entries');
submit(p.day);submit(w.cans-1);test(!tjWatered()&&J.j14.stage==='cans'&&!tHas('can'),'dry before carry');
tjJ14Start();submit(w.cans);test(tjWatered()&&!J.done.j14&&tHas('can')&&tLooseGone('can'),'water and stow');
submit(p.day);test(J.j14.stage==='reserve'&&!J.done.j14,'one day cannot cover two');submit(2*p.day);
submit(p.add+1);test(!J.done.j14,'reject overfill');
press('tjleave');t.jobs=JSON.parse(JSON.stringify(t.jobs));J=TJ();
test(greenReturn(t)&&t.greenBeds&&!greenReturn(t),'single regrowth before finishing');
tjJ14Start();test(J.j14.stage==='tank','resume');submit(p.add);test(J.done.j14&&J.j14.tankReady,'two days');
J=fresh();tTakeLoose({id:'can'});tjJ14Start();submit(p.day);submit(w.cans);
test(t.pocket.filter(k=>k==='can').length===1,'no duplicate can');
J=fresh();t.gone={can:1};t.placed=[{room:'living',thing:'can',how:'floor'}];tjJ14Start();submit(p.day);submit(w.cans);test(!tjWatered()&&!tHas('can')&&el('tjmsg').textContent.includes('Living'),'placed can remains');
J=fresh();J.j14={tries:3,last:9};tjJ14Start();test(J.j14.stage==='litres'&&J.j14.tries===3,'old partial');J.done.j14=true;tjJ14Start();test(said.includes('Done!')&&greenReturn(t),'prior completion');
test(seen===2000,"a binding early date per shelf");
console.log({count,seeds:2000,repeats,isolatedFirstExpiry:seen});
})();
