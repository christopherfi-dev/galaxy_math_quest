// The lift unlocks the existing route to Power. New totals and snapshots
// stay with the guest who selected the crates, including older KIS saves.
let stopCargo;
function cargo(){
 if(s.loaded)return say('The lift is clear. You can walk to Power Bay.');
 const draft=CargoLift.restore({load:s.load,total:s.total,measured:s.scaleLoad,replace:s.scaleReplace});
 say('Cargo lift');
 const desk=document.createElement('section');
 panel().append(desk);
 stopCargo=mountCargo(desk,draft,{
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
