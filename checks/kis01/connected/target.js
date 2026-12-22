// Keep one wall instance. Closing the panel freezes its countdown and hides
// the deal, even if the next object replaces the contents of the dialog.
let targetHost,targetView;
function modelClue(){
 return s.testedCannons?'Equal power kept the model flying straight.':'Tap the model beside Nia and fire both cannons.';
}
function inspectTarget(){
 const phase=s.targetRound?.phase;
 const passed=!!S.done.target;
 const msg=phase==='live'?'Your round is paused. Stop on an even total from 32 to 40.':
    phase==='share'?'Your total is right. Share the power equally between the two cannons.':
    phase==='over'||phase==='finished'?'Look back at your hits on the target wall.':
    passed?'You passed Target Practice! '+modelClue():
    'Nia says, “My model turns if one cannon pushes harder. Can you hit the lights and share 32 to 40 power points equally?”';
 say(msg,[
   [phase?'See my round':passed?'Play again':'Try it',openWall,true],leave]);
}
function openWall(){
 say('Target practice');
 if(!targetHost){
   targetHost=document.createElement('section');targetHost.id='wallHost';
   const root=targetHost.attachShadow({mode:'open'});
   root.innerHTML=targetTemplate;
   targetView=mountTarget(root,{
     read:()=>s.targetRound,close:closeLook,
     progress:()=>({next:modelClue(),count:weaponsCourse.count(),pending:S.cards.some(c=>c.task==='target'&&c.unseen)}),
     write(round){
       s.targetRound=round;
       if(round?.phase==='charged'&&WallRules.restore(round)){
         s.cannonTrial={power:WallRules.total(round.hits)/2,shown:!!round.revealed};
         save();
         creditWeapons();
         drawStatus();
         drawFurniture('weapons',host.engine.roomEls.ks_weapons);
         lines=[...lines.slice(-3),{text:'Target Practice passed! '+modelClue()}];drawLog();
         return;
       }
       save();
     }
   });
 }
 targetView.refreshResult();
 panel().append(targetHost);
}
function targetFace(){
 const lit=!!s.cannonTrial;
 return rect(0,0,100,100,'#122639',9,'#6a98b4',3)+
   many(2,i=>rect(10+i*42,5,38,5,lit?ice:'#52738f',2,'none'))+
   many(9,i=>{
     const x=22+28*(i%3),y=26+28*Math.floor(i/3);
     return circle(x,y,12,'#071725','#4e7289',1.5)+
       circle(x,y,8,[1,3,5,7].includes(i)?lit?ice:sun:'#17334a','none');
   });
}
function inspectModel(){
 const n=s.cannonTrial?.power;
 say(n?'The target wall gave each cannon '+n+' power points. What happens if you fire both?':
    (racks.locked?'Your ammo is in pairs. ':'')+'Only one cannon has power. Try it! The target wall can power both.',[
   ['Fire one',()=>fireModel(false)],
   ...(n?[['Fire both',()=>fireModel(true),true]]:[]),leave]);
}
function fireModel(both){
 if(both&&!s.testedCannons){s.testedCannons=true;save();drawStatus()}
 modelTest=both?'both':'one';
 say(both?'Both cannons fire together. The ship stays straight.':'One cannon fires. The ship turns.');
}
// A brief recoil on the model stand. The unequal impulse turns the model
// about the central mount. The two equal impulses leave it pointing ahead.
let modelTest='';
function modelFace(){
 const test=modelTest;modelTest='';
 const ready=!!s.cannonTrial;
 const pad=rect(4,79,92,17,'#376382')+many(2,i=>rect(12+i*43,84,33,6,i===0||ready?ice:'#152b41',2));
 const hull=path('M32 55L10 73V48L34 29Z',red)+path('M68 55L90 73V48L66 29Z',red)+
   path('M30 76Q18 29 50 4Q82 29 70 76Z',paper)+path('M31 34Q37 12 50 4Q63 12 69 34Z',red)+circle(50,49,11,ice,ink,4);
 const guns=many(2,i=>rect(13+62*i,34,12,25,'#234969',4)+rect(15+62*i,35,8,7,i===0||ready?ice:'#6a788a',1));
 const flash=test?'<g class="blast">'+many(test==='both'?2:1,i=>at(19+i*62,31,1,path('M-5 0L0 -20L5 0Z',sun,white,1)))+'</g>':'';
 return pad+'<g class="testHull '+test+'">'+hull+guns+flash+'</g>';
}
