(() => {
 for(const doneLaunch of [false,true]){
 const [t,J]=fullState([],'listening',45);
 if(doneLaunch){J.done.launch=true;t.launched=true}
 S.pullZone=false;t.found.pilot=true;t.found.voltara=true;
 tGive('recorder');
 J.ravi={step:'bars',tally:Array.from(TRAVI),bars:Array.from(TRAVI),tries:0};
 tjRavi();
 fail(J.done.ravi&&/ship/i.test(info.desk),['recorder',doneLaunch]);
 fail(!/isn.t an attack|is a call for help|it.s a call for help|it.s waiting|someone is stranded|trapped down there/i.test(info.desk),['premature recorder claim',doneLaunch,info.desk.slice(0,330)]);
 t.room='food';tjPullChief();
 const nok=info.w;
 t.room='control';tjMcScreen();info.b[0][1]();
 fail(S.pullZone,'MC marker');
 fail(!/isn.t chasing ships|it.s waiting/i.test(info.w),['premature warning',doneLaunch,info.w]);
 t.room='hangar';J.j12={notes:[2,5,9],full:[1,1,1],tries:0};tjGauges();
 fail(!/fill every tank|need\? Write/i.test((info.w||'')+' '+(info.desk||'')),['full gauges',doneLaunch]);
 fail(!/empty|low/i.test(tWords('stardust')),['Stardust',doneLaunch,tWords('stardust')]);
 if(doneLaunch) {
   t.room='food';tChief();
   fail(!/we need to|still be calling|took food for|let.s go and get|they.re still on|they.re still out/i.test(info.w),['late greeting',info.w]);
   let goodbye=info.b.find(x=>/goodbye/i.test(x[0]));
   if(goodbye){goodbye[1]();fail(!/won.t pack itself/i.test(info.w),['late goodbye',info.w])}
   for(const k of ['presents','cocoa']){tGive(k);tChiefGift(k);fail(!/go and get them|go and find|eaten dried peas for two days/i.test(info.w),['late gift',k,info.w])}
   fail(!/shut tight/i.test(tWords('spacedoors')),['return doors',tWords('spacedoors')]);
   fail(!/where is the crew|journey home is the next|safe on planet nourish/i.test(tMissionHtml()+' '+tEndWords()),['return status',tEndWords()]);
   t.room='greenhouse';J.j11={tries:0};tjJ11Win();fail(!/for the way home|survive the trip/i.test(info.w),['late seedlings',info.w]);
   t.room='common';tjChiefGameOffer();fail(info.b.some(x=>/cards|game|play/i.test(x[0])),['optional battle',info.w]);
 }
 }
 reportTest();
})();
