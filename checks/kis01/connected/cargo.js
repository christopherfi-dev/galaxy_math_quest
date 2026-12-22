// The lift unlocks the existing route to Power. New totals and snapshots
// stay with the guest who selected the crates, including older KIS saves.
// Never reweigh an existing guest's crates, including partially loaded lifts.
if(s.cargoOffset==null)s.cargoOffset=old?0:Math.floor(Math.random()*9);
const manifest=cargoManifest(s.cargoOffset);
let stopCargo;
function cargo(){
 if(s.loaded)return say('The lift is clear. You can walk to Power Bay.');
 const draft=manifest.restore({load:s.load,total:s.total,measured:s.scaleLoad,replace:s.scaleReplace});
 say('Cargo lift');
 const desk=document.createElement('section');
 panel().append(desk);
 stopCargo=mountCargo(desk,draft,{
   manifest,
   write(m){
     s.load=m.load.slice();s.total=m.total;
     s.scaleLoad=m.measured?.slice()??null;s.scaleReplace=m.replace;
     if(m.loaded)s.loaded=true;
     save();
   },
   leave(){
     closeLook();
     if(s.loaded)present(()=>say('30 tons aboard! You can walk to Power Bay.'));
   }
 });
}
