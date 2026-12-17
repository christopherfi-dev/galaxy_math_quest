(() => {
 const graph={docking:['food','hangar','entry'],entry:['galley','docking','common','fuel'],common:['control','engine','living','entry'],control:['power','common','listening'],food:['sickbay','galley','docking'],galley:['food','living','water','entry'],living:['galley','greenhouse','listening','common'],listening:['observatory','living','control'],observatory:['listening'],greenhouse:['living','water'],water:['greenhouse','sickbay','galley'],sickbay:['water','food'],power:['control','engine'],engine:['power','common','fuel'],fuel:['engine','entry','hangar'],hangar:['fuel','docking']};
 const goals=[
 ['j2','docking','book',/pilot/i],['j3','hangar','logscreen',/shuttle/i],
 ['j5','power','board',/rescue ship/i],['j6','listening','dish',/dish/i],['j13','listening','radio',/beep|map|picture/i],
 ['chief','sickbay','cupboard',/first.aid/i],['chief','observatory','chief',/Observatory|Nok/i],['chief','food','chief',/Nok/i],
 ['j7','food','stores',/sort/i],['j8','galley','foodChart',/food|crew/i],['j9','food','crate2',/feed|pack/i],['j12','hangar','tanks',/gauge/i],['j12','fuel','pump',/pump/i],
 ['j10','greenhouse','growTimer',/light/i],['j11','greenhouse','bed2',/seedling/i],['j14','greenhouse','bed3',/water/i],['j15','common','cardTable',/card/i],['launch','hangar','console',/launch/i]
 ];
 for(const [key,room,spot,label] of goals){
  // Distances from target, using an independent map with no secret vent.
  const d={[room]:0}, q=[room];
  while(q.length){const r=q.shift();for(const n of graph[r])if(!(n in d)){d[n]=d[r]+1;q.push(n)}}
  for(const from of Object.keys(graph)){
    let [t,J]=key==='chief'||key==='j13'?midState(from):fullState([key],from);
    if(key==='chief'&&room==='observatory')t.pocket.push('firstaid');
    if(key==='chief'&&room==='food')t.chief='free';
    if(key==='j12'&&room==='fuel')J.j12={notes:tjWarm().tanks.map(g=>g.need),readings:tjWarm().tanks.map((g,i)=>STK[i][1]-g.need),full:[0,0,0]};
    if(key==='j14')J.asked14=true;
    if(key==='j15')J.asked15=true;
    const id=[key,room,from].join('.');
    fail(tSelectLead(key)&&!tCueDoor(from)&&tActiveLead().spot===spot,id+' selected');
    fail(label.test(briefQuestion())&&tMissionHtml().includes('data-follow="'+key+'" aria-pressed="true"'),id+' banner');
    const hint=caseLead(),route=tCueDoor(from);
    fail(TJ().showRoute&&tActiveLead().room===room&&tNext().job===key,id+' target');
    fail(from===room?!route&&/Here/.test(hint):!!route&&graph[from].includes(route[1])&&d[route[1]]===d[from]-1&&hint.includes(TNAME[route[1]]),[id,'route',route,hint]);
    S.tally=clone(t);fail(tActiveLead().job===key&&tGuidance()===hint&&JSON.stringify(tCueDoor(from))===JSON.stringify(route),id+' reload');
  }
 }
 let [t,J]=midState('observatory');t.found.vent=true;
 tSelectLead('chief');fail(/vent.*greenhouse/i.test(caseLead()),'discovered vent');
 tSelectLead('j13');fail(!tCueDoor('observatory')&&tActiveLead().spot==='radio','switch resets route');
 tSelectLead('chief');tGive('firstaid');fail(tActiveLead().room==='observatory'&&/Give Nok/.test(caseLead()),'kit held');
 TALLY.api={refresh(){},applyLight(){},ROOMS:{}};tNokKit();TALLY.api=null;fail(t.chief==='free'&&!tHas('firstaid')&&tActiveLead().room==='food','kit handoff');
 t.room='food';tChief();fail(J.askedC&&tActiveLead().job==='j13','radio after Nok');
 [t,J]=midState();tSelectLead('j13');J.j13={tries:0,got:2};tjJ13Win();fail(tActiveLead().job==='chief'&&!tCueDoor(t.room),'Nok after radio');
 [t,J]=fullState(['j5','j6','j13']);delete J.asked6;delete J.asked13;delete J.asked56;delete J.story5;
 fail(tActiveLead().job==='j5','lever reload');J.done.j5=true;J.story5=true;J.asked56=true;fail(tActiveLead().job==='j6','board reload');
 [t,J]=fresh('power');Object.assign(J,{done:{j2:true,j3:true},asked4:true,story4:true});
 fail(tActiveLead().spot==='board'&&/board/i.test(caseLead()),'board diagnosis');J.seen.board0=true;fail(/Call Control/i.test(caseLead()),'board report');
 J.diag=1;const visited=new Set();
 for(let k=0;k<5;k++){const g=tActiveLead(),i=TJROOMS.findIndex(x=>x[1]===g.room);fail(g.spot==='thermo'&&i>=0&&!visited.has(i),'next thermometer '+k);t.room=g.room;J.rec[i]=tjWarmOf(i).t;visited.add(i)}
 fail(tActiveLead().spot==='wallChart','chart');J.j4={chartOk:true,fixed:true};fail(tActiveLead().spot==='lever','lever');
 console.log('guide');reportTest();
})();
