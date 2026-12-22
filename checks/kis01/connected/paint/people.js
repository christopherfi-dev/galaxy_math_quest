// The station stage still owns feet, scale, depth sorting, names and input.
// A standing pose may turn or react. Only Lou has painted strides so far.
cast.nav={name:'Sal',look:7,x:933,
 get question(){
   if(s.report==='I see green dots.')return '“I’m drawing the green dots you saw. I wonder if they move on their own.”';
   if(s.report==='Are there trees?')return '“Remember those trees you asked about? I’m drawing them on my map.”';
   if(s.report==='Can we test another spot?')return '“I marked the far shore on my map. Thanks for the idea!”';
   if(s.kisQuestion==='hill')return '“Remember the hill you asked about? I left two photos in the Survey Room.”';
   if(s.kisQuestion==='water')return '“You asked about the water. I brought some home in a jar.”';
   return s.kisSalVisit?'“I’m checking my island map. I want to know more about the water in my jar.”':'“I brought a little of the island home.”';
 },
 get answers(){return [
   (s.kisSalVisit||s.report||s.kisQuestion==='water')?['Where did you get the water?', '“I filled the jar at one spot by the shore. The jar is on the table in the Survey Room.”']:
     ['What did you bring back?', '“I brought back a jar of water. It’s on the table in the Survey Room. Try tilting it!”'],
   ['Why are your boots muddy?', '“I walked up the hill to get a better look. I even got mud on a photo!”']
 ]}
};
roomArt.lampBot='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(swapArt().robot(0,true));
roomArt.sizes.lampBot=[228,199];
roomArt.sizes.cadet_6_front=[3,5];
const crewPoses={
 store:['cadet_6_front','cadet_6_front','cadet_6_front'],
 power:['lampBot','lampBot','lampBot'],
 dock:['A4_3','B4_4','B4_6'],
 shield:['B6_5','B6_8','B6_5'],
 engine:['A5_2','B5_2','A5_2'],
 weapons:['A5_3','B5_3','A5_3'],
 nav:['B6_1','B6_3','B6_1']
};
function onDuty(id,t,face,walking,spoken=false){
 if(id==='mess'){
   const found=s.boot==='found';
   if(!walking)return 'B1_'+((found?5:1)+(face==='back'?1:0));
   const i=Math.floor((t-(face==='back'?77:20))/2)%4;
   // The sock sheet's rear contacts are in the opposite phase from
   // the laced sheet. Alternate left and right over the supporting foot.
   const n=face==='front'?i+1:(found?i+5:[7,6,5,8][i]);
   return (found?'C2_':'C1_')+n;
 }
 return crewPoses[id][spoken?2:t>=48&&t<76?1:0];
}
function dressWorker(sprite,key){
 if(!sprite||sprite.dataset.pose===key)return;
 const [w,h]=roomArt.sizes[key];
 sprite.parentElement._ratio=w/h;
 sprite.src=roomArt[key];
 sprite.dataset.pose=key;
}
