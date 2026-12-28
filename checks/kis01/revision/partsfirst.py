"""Parts that are waiting come first when the child touches their ship.

Marc, 28 December: "Yes" to number 2 of the six things. With the Power Module or the Navigator fitted, the ship only talked about
that part. The ones still waiting were behind "Other ship parts", so a child could think the game was broken. The words are the
ones the game already had for each part.
"""

WAITING = r"""// A part that is ready to fit is the first thing the ship offers.
function waitingParts(){
 return [
   [powerCourse,'Add Power Module',dockPower,c=>'Lamp Bot sent the '+PVER.Power[c.choice.i][0]+'. Add it to your ship?'],
   [navigationCourse,'Add Navigator',dockNavigator,c=>'Sal sent the '+PVER.Navigation[c.choice.i][0]+'. Add it to your ship?'],
   [weaponsCourse,'Add Weapons',dockWeapons,c=>'Nia sent the '+PVER.Weapons[c.choice.i][0]+'. Fit both cannons to '+c.ship+'?'],
   [engineCourse,'Add Engine Core',dockEngine,c=>'Pip saved the '+PVER['Engine Core'][c.choice.i][0]+' for '+c.ship+'. Add it here?'],
   [shieldCourse,'Add Shield Generator',dockShield,c=>'You brought the '+PVER.Shield[c.choice.i][0]+' back to '+c.ship+'. Ready to add it?']
 ].map(([course,label,fit,words])=>({part:course.state(),label,fit,words})).filter(({part})=>part.choice&&!part.added);
}
"""


def apply(html: str) -> str:
    def patch(old, new):
        nonlocal html
        assert html.count(old) == 1, (html.count(old), old[:90])
        html = html.replace(old, new)

    patch("function inspectShip(){\n", WAITING + "function inspectShip(){\n")
    patch(""" const power=powerCourse.state();
 if(power.choice){
   const other=[];
""", """ const power=powerCourse.state();
 const waiting=power.choice||nav.choice?waitingParts():[];
 if(waiting.length){
   const fitted=[[power,'Test my power',dockPower],[nav,'Check my route',dockNavigator],[w,'Test my Weapons',dockWeapons],[b,'Test my engine',dockEngine],[a,'Test my shield',dockShield]]
     .filter(([part])=>part.added).map(([,label,test])=>[label,()=>test(false)]);
   // Five buttons fit on a phone. The rest are one step away, or come next time.
   const rest=[];
   if(fitted.length)rest.push(['Other ship parts',()=>say('Which part would you like to see?',[...fitted,leave])]);
   rest.push(['More options',()=>say('What else would you like to try?',[...choices,leave])]);
   const ready=waiting.slice(0,4).map(({label,fit})=>[label,()=>fit(true),true]);
   return say(identity+waiting[0].words(waiting[0].part),[...ready,...rest.slice(Math.max(0,ready.length+rest.length-4)),leave]);
 }
 if(power.choice){
   const other=[];
""")
    return html
