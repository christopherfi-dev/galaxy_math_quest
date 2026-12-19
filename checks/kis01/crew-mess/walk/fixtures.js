// Temporary scenery replaces the unused back exit. The pictures are non-interactive.
// All taps go to the underlying station engine and walks end at authored stands.
function stageBreakfast(){
  const host=engine.roomEls.breakfast;
  if(!host)return;
  host.querySelectorAll('.trial-prop').forEach(el=>el.remove());
  if(spec.roomControls) {
    const present=rooms.breakfast.spots.find(s=>s.id==='parcel');
    present.name=state.mug?'my mug':'parcel';
    present.words=state.mug?['mug',state.mug.toLowerCase()+' mug']:['gift','present'];
    TSNAME.parcel=present.name;
    drawWords();
  }
  function prop(left,top,width,height,depth,drawing){
    const el=document.createElement('div');
    el.className='trial-prop';
    el.style.cssText='pointer-events:none;position:absolute;left:'+left+'px;top:'+top+'px;width:'+width+'px;height:'+height+'px;z-index:'+depth;
    el.innerHTML='<svg viewBox="0 0 100 100" width="100%" height="100%" preserveAspectRatio="none">'+drawing+'</svg>';
    host.appendChild(el);
  }
  const shelf='<rect x="0" y="0" width="100" height="100" fill="#846043" rx="4" stroke="#493321" stroke-width="3"/>';
  prop(814,82,369,349,412,'<rect width="100" height="100" rx="4" fill="#264d54" stroke="#162c36" stroke-width="4"/><circle cx="50" cy="35" r="26" fill="#205584" stroke="#77acba" stroke-width="4"/><path d="M25 42Q48 20 74 42" stroke="#a7e6da" fill="#378ead" stroke-width="2"/>');
  prop(852,165,148,207,422,'<rect x="14" y="56" width="72" height="44" fill="#ebddbb" rx="18"/><path d="M26 100V70H74V100" fill="#0d736d"/><rect x="20" y="13" width="60" height="52" rx="18" fill="#b7724b"/><circle cx="38" cy="38" r="3"/><circle cx="62" cy="38" r="3"/><path d="M40 50Q50 58 60 50" stroke="#291c1a" stroke-width="3" fill="none"/><rect x="14" y="2" width="72" height="25" rx="9" fill="#1a9991"/>');
  prop(815,359,368,78,428,shelf);
  const jar=state.taken.mustard?'':'<rect x="36" y="28" width="29" height="19" rx="5" fill="#ffc54f"/><rect x="36" y="26" width="29" height="5" fill="#c65536"/>';
  prop(594,125,204,344,460,'<rect x="2" y="1" width="96" height="97" rx="7" fill="#a9e4d8" stroke="#16434f" stroke-width="4"/>'+
    (state.cool?'<rect x="9" y="8" width="82" height="81" fill="#205662"/><path d="M10 49H90M10 79H90" stroke="#fff" stroke-width="3"/>'+jar:'<path d="M3 31H98M82 41V64" stroke="#16434f" stroke-width="5"/>'));
  function cup(mark,full=false){
    const fish='<path d="M29 51L16 38V64Z" fill="#16838a"/><ellipse cx="44" cy="51" rx="20" ry="13" fill="#16838a"/><path d="M36 41L45 32L51 41" fill="#16838a"/><circle cx="54" cy="48" r="3" fill="white"/>';
    const icon=spec.roomControls && mark==='Fish'?fish:'<text x="43" y="66" text-anchor="middle" font-size="45" fill="#2d426b">'+(mark==='Fish'?'<tspan>◀●</tspan>':mark)+'</text>';
    const water=full?'<g data-water=""><ellipse cx="43" cy="18" rx="34" ry="10" fill="#30cfea" stroke="#0d5974" stroke-width="3"/><path d="M23 18Q31 13 44 16" stroke="white" stroke-width="4" fill="none"/></g>':'';
    return '<circle cx="80" cy="51" r="15" fill="none" stroke="#fff0cb" stroke-width="7"/><rect x="8" y="18" width="70" height="68" rx="14" fill="#fff0cb" stroke="#4d3333" stroke-width="3"/>'+icon+water;
  }
  prop(1180,324,291,30,430,shelf);
  ['★','▰','☾','••'].forEach((m,i)=>prop(1185+70*i,256,71,81,440,cup(m)));
  prop(1025,276,121,105,447,state.mug?cup(({Fish:'Fish',Rocket:'▲',Sun:'☀'})[state.mug],state.full):
    '<rect x="6" y="8" width="87" height="90" rx="9" fill="#fff3d2" stroke="#492f20" stroke-width="4"/><path d="M6 51H93M50 8V98" stroke="#e17739" stroke-width="13"/>');
  prop(422,373,135,92,470,'<rect width="100" height="100" fill="#f9e4b7"/><rect x="8" y="8" width="84" height="73" fill="#37a3ca"/><path d="M16 63L40 18L82 30L50 41L37 68Z" fill="#8bc16d"/>');
}
function breakfastAction(id){
  function choose(){
    tSay('“This mug is yours. Want a picture on it?”',[...['Rocket','Fish','Sun'].map(name=>[name,()=>{
      state.mug=name;store();stageBreakfast();tSay('Bea turns your '+name.toLowerCase()+' mug towards the door.');
    }]),['Not now',()=>tSay('Bea keeps it wrapped.')]]);
  }
  if(id==='parcel'||id==='cook'){
    if(state.full)tSay('Your '+state.mug.toLowerCase()+' mug is full.',[
      ['Drink the water',()=>{state.full=false;store();stageBreakfast();tSay('You drink the cool water.')}],
      ['Leave',()=>{}]
    ]);
    else if(state.mug)tSay('“I saved your '+state.mug.toLowerCase()+' mug. Want some water?”',[['Yes, please',()=>{
      if(spec.roomControls){state.full=true;store();stageBreakfast();}
      tSay('Bea fills it to the top.');
    }],['Leave',()=>tSay('Bea waves.')]]);
    else choose();
  }else if(id==='cups')tSay('Bea says, “The star is Jo’s. The one with dots is mine.”');
  else if(id==='cooler'){
    if(world.here(id).item && !state.taken.mustard){
      state.cool=true;store();stageBreakfast();
      return false; // Continue into Tally's ordinary find, leave and Bag actions.
    }
    state.cool=!state.cool;store();stageBreakfast();
    tSay(!state.cool?'You close the fridge.':state.taken.mustard?'The shelf is empty.':'There’s a jar of mustard on the shelf.');
  }else if(id==='island')tSay('An island shaped like a bent finger. Kit wrote “Trees?” on the back.');
  else return false;
  return true;
}
