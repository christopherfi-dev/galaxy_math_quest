(() => {
 let stories=new Set();
 const core=()=>S.cards.filter(x=>x.id==='U-EC').length;
 const countLaunch=()=>S.log.filter(x=>x.what==='Operation Stardust: launched').length;
 for(let i=1;i<=36;i++){
   let [t,J]=fullState([],'hangar',i);
   const owns=!!(i&1),pencils=!!(i&2),cards=!!(i&4),seeds=!!(i&8);
   if(owns)S.cards.push(GMQCards.record('U-EC','earlier reward'));
   t.gave.presents=pencils;if(cards)t.pocket.push('teo','ada','ravi');J.done.j11=seeds;
   const v=tjWarm(),food=({Protein:'roasted chickpeas',Grains:'rice cakes',Snacks:'crackers',Dairy:'cheese'})[v.fell];
   stories.add(food);
   tjLaunch();fail(info.kind==='brief','report '+i);
   for(const wrong of ['cOff','cStop']){tap(wrong);fail(!J.report&&!J.course&&!J.flight&&!t.launched&&pick('cMsg').textContent,'report failed '+i)}
   tap('cPull');fail(J.report&&!J.course&&!J.flight&&!t.launched&&info.kind==='course','course pending '+i);
   for(const wrong of ['plot0','plot1']){tap(wrong);fail(!J.course&&!J.flight&&!t.launched&&pick('tjmsg').textContent,'wrong course '+i)}
   tap('tjleave');S.tally=clone(t);J=TJ();t=TS();tjLaunch();
   fail(info.kind==='course','course reload '+i);
   tap('plot2');fail(J.flight&&J.course&&!t.launched&&!J.done.launch,'course '+i);
   const original=[];
   for(let k=0;k<7;k++){
     fail(J.flight.step===k&&info.kind==='launch'&&!J.done.launch,'step '+i+'/'+k);
     original.push(info.desk.split('<div class="row">')[0].split('</p>')[1]);
     S.tally=clone(t);J=TJ();t=TS();tjLaunch();
     fail(J.flight.step===k&&info.kind==='launch'&&info.desk.includes(original[k]),'resume '+i+'/'+k);
     const callback=pick('tjgo').onclick;
     callback();callback();
     fail((k===6?J.done.launch:J.flight.step===k+1),'double tap '+i+'/'+k);
   }
   fail(t.launched&&J.done.launch&&core()===1&&countLaunch()===1,'commit '+i);
   fail(original[3].includes(food)&&original[4].includes('five')&&original[5].includes('first signal'),'causality '+i);
   fail(original[0].includes('pencil')===pencils&&original[4].includes('seedling')===seeds&&original[4].includes('three cards')===(cards&&!seeds),'branches '+i);
   const record=JSON.stringify(J.flight);
   t.gave.presents=!pencils;t.pocket=cards?[]:['teo','ada','ravi'];J.done.j11=!seeds;
   tjLaunch();info.b[0][1]();
   for(let k=0;k<7;k++){fail(info.desk.includes(original[k]),'replay scene '+i+'/'+k);tap('tjgo')}
   fail(JSON.stringify(J.flight)===record&&core()===1&&countLaunch()===1&&!tjLaunchReady(),'replay state '+i);
 }
 let [t,J]=fullState();J.done.launch=true;t.launched=true;J.report=true;t.gave.presents=true;t.pocket.push('teo','ada','ravi');J.done.j11=true;
 tjLaunch();info.b[0][1]();
 for(let k=0;k<7;k++)tap('tjgo');
 fail(core()===0&&countLaunch()===0&&J.done.launch&&!tjLaunchReady(),'legacy replay has no grants');
 fail(!J.flight?.pencils&&!J.flight?.cards&&!J.flight?.seeds,'legacy late gifts ignored');
 console.log({stories:[...stories]});reportTest()
})();
