// The lift unlocks the existing route to Power. New totals and snapshots
// stay with the guest who selected the crates, including older KIS saves.
// Never reweigh an existing guest's crates, including partially loaded lifts.
if(s.cargoOffset==null)s.cargoOffset=old?0:Math.floor(Math.random()*9);
const manifest=cargoManifest(s.cargoOffset);
let stopCargo;
const towerBrief='Voltara’s power tower broke. Spare parts fix it. Power cells restart it. Both starred crates must go.';
const liftBalance='The lift has 7 places. To balance the weight on the other side, your 7 crates must weigh exactly 30 tons together.';
function cargo(){
 if(s.loaded)return say('All 7 crates are on your ship, including the spare parts and power cells. The way to Power Bay is clear.',[leave]);
 if(s.load?.length||s.total||s.scaleLoad)return loadCargo();
 const start=['Load the lift',loadCargo,true];
 say('Sal says, “'+towerBrief+' Load 7 crates weighing exactly 30 tons.”',[start,['Why 30 tons?',()=>say(liftBalance,[start,leave])],leave]);
}
function loadCargo(){
 const draft=manifest.restore({load:s.load,total:s.total,measured:s.scaleLoad,replace:s.scaleReplace});
 say('Cargo lift');
 const desk=document.createElement('section');
 panel().append(desk);
 stopCargo=mountCargo(desk,draft,{
   manifest,course:{count:()=>navigationCourse.count(),pending:()=>S.cards.some(c=>c.task==='cargo'&&c.unseen)},
   check:event=>navigationCourse.check('cargo',event),
   write(m){
     s.load=m.load.slice();s.total=m.total;
     s.scaleLoad=m.measured?.slice()??null;s.scaleReplace=m.replace;
     if(m.loaded)s.loaded=true;
     save();
     if(m.loaded){
       creditNavigation();refresh();drawStatus();
       lines=[...lines.slice(-3),{text:'The cargo is aboard. Power Bay is open.'}];drawLog();
     }
   },
   leave:closeLook
 });
}
