"""Fuel Calculation: three routes for the task. Two more are there for a child who wants to help.

Marc, 28 December: "We can do A. But have the option. ... after they succeed. There are 2 other possible routes we are considering.
Do you want to help out and calculate if they are safe or not? It should be obvious that this is purely optional. But if they do
choose to do it, they get a hidden card. A secret card as a thank you because the route that they do find..is always the best of
the 5 options".

Routes 0 to 2 are the task: two reach Voltara and one can't reach its pump. Routes 3 and 4 are extra: one runs out on the last leg
and the other always beats all the rest. Nothing says there's a card until Sal gives it. A plan saved with five routes starts again.
"""

CHART = r"""function fuelChart(random=Math.random) {
  const integer=(lo,hi)=>lo+Math.floor(random()*(hi-lo+1));
  const second=integer(2,12),best=second+integer(2,6),extra=best+integer(3,6);
  const route=(pump,balance)=>{
    const first=integer(33,54),add=integer(31,52);
    return {cost:[first,100-first-pump,add+pump-balance],add};
  };
  const mix=rows=>{
    for(let i=rows.length-1;i>0;i--){
      const j=integer(0,i);
      [rows[i],rows[j]]=[rows[j],rows[i]];
    }
    return rows;
  };
  // The route that can't reach its pump looks good if the pilot counts the fuel too early.
  return [...mix([route(integer(0,17),best),route(integer(0,17),second),route(-integer(1,6),integer(3,18))]),
    ...mix([route(integer(6,17),extra),route(integer(0,17),-integer(1,6))])];
}
"""

STAGE = r""" const TASK=3;
 const filed=list=>list.filter(f=>f.stage==='filed').length;
 const count=d=>filed(d.flights);
 const tally=d=>d.more?filed(d.flights.slice(TASK))+' of 2 tested':filed(d.flights.slice(0,TASK))+' of 3 tested';
 const stage=d=>d.active!==null?d.flights[d.active].stage:
   d.winner===null?(filed(d.flights.slice(0,TASK))===TASK?'best':'choose'):
   !d.more?'done':filed(d.flights.slice(TASK))<2?'extra':d.best===null?'better':'found';
 const chosen=d=>d.best===null?d.winner:d.best;
"""

VALID = r""" function validMap(rows){
   if(!Array.isArray(rows)||rows.length!==5)return false;
   const ends=[];
   for(const r of rows){
     if(!r||!Array.isArray(r.cost)||r.cost.length!==3||
        ![...r.cost,r.add].every(x=>Number.isInteger(x)&&x>0&&x<=100))return false;
     const [a,b,c]=r.cost,atPump=100-a-b,left=atPump+r.add-c;
     if(a>=100||atPump+r.add>100)return false;
     ends.push(atPump<0?'pump':left<0?'last':left);
   }
   const safe=list=>list.filter(Number.isInteger),three=ends.slice(0,TASK),two=ends.slice(TASK);
   const [a,b]=safe(three),best=safe(two);
   return three.includes('pump')&&safe(three).length===2&&a!==b&&
     two.includes('last')&&best.length===1&&best[0]>Math.max(a,b);
 }
"""

LIST = r""" function flightList(p,phase){
   const best=phase==='best'||phase==='better',done=phase==='done',extra=phase==='extra',found=phase==='found';
   const training=options.pending&&!options.practice;
   const [head,line]={
     choose:['Test routes to Voltara','Try all three routes. Each starts with 100 units of fuel.'],
     best:['Which route leaves the most fuel?','Two routes reached Voltara. Tap the one that gives us more fuel to wait.'],
     done:[training?'Fuel Calculation passed!':'Practice plan ready!',done?(training?'Sal saved the ':'You chose the ')+M.names[d.winner]+' route. With '+units(d.flights[d.winner].tank)+' left, we can keep flying until the pad is free!':''],
     extra:['Are these two routes safe?','You already have a good route. These two are extra, so you can stop any time.'],
     better:['Which route leaves the most fuel now?','Three routes reach Voltara. Tap the one with the most fuel left.'],
     found:['You found the best route!',found?M.names[d.best]+' leaves us '+units(d.flights[d.best].tank)+'. That’s the most fuel of all five!':'']
   }[phase];
   title(p,head);
   const sub=el(p,'p','fuelSub',line);
   reading=head+' '+sub.textContent;
   const list=el(p,'div','flightList');
   // The new routes come first. While they're being tested, the saved route stays below them to compare.
   const rows=extra?[3,4,d.winner]:d.more?[3,4,0,1,2]:[0,1,2];
   rows.forEach(i=>{
     const f=d.flights[i];
     const tested=f.stage==='filed',safe=tested&&f.leg===3;
     const can=best?safe:!done&&!found&&!tested;
     const kept=done||extra?i===d.winner:found&&i===d.best;
     const b=can?button(list,'fuelPath','','route',i):el(list,'div','fuelPath logged');
     b.style.setProperty('--planet',art.paints[i]);
     if(kept)b.classList.add('winner');
     icon(b,'miniMoon',art.moon(i));
     const text=el(b,'span','routeName');
     el(text,'strong','',M.names[i]);
     const active=f.attempts.length>0||f.helps.length>0;
     const status=tested?(safe?landed:shortage):active?'In progress':'To moon · '+units(d.routes[i].cost[0]);
     el(text,'span','',status);
     reading+=' '+M.names[i]+'. '+status.replace('·','')+'.';
     if(tested&&!safe)reading+=f.leg===1?' Still at the moon.':' Still at the pump.';
     if(tested){
       const measure=el(b,'span','miniTrack');
       measure.setAttribute('aria-hidden','true');
       if(safe){
         const bar=el(measure,'i','');
         bar.style.width=f.tank+'%';
       }
       const balance=safe?units(f.tank)+' left':units(f.short)+' short';
       el(b,'strong',safe?'arrived':'halted',balance);
       reading+=' '+balance+'.';
     }else{
       const line=el(b,'span','tinyFlight');
       icon(line,'tinyPump',art.pump);
       el(b,'strong','openPath',active?'Resume':'Test');
     }
     el(b,'span','pointer',can?'›':kept?'✓':'');
   });
   if(phase==='choose')reading+=' '+el(p,'p','fuelTip','We may need to keep flying until the landing pad is free.').textContent;
   if(done&&training){
     const reward=el(p,'div','fuelReward');
     reading+=' '+el(reward,'strong','','Navigation · '+options.count()+' of 3 tasks complete').textContent;
     if(options.pending())button(reward,'fuelGold fuelClaim','Collect my battle card','collect');
   }
   if(found&&options.tellSal?.())button(el(p,'div','fuelReward'),'fuelGold fuelClaim','Tell Sal','sal');
   if(notice)message(p,notice);
 }
"""

DESK = r"""// The extra routes wait on the gauge. Sal asks once, and never puts them in the way of the next job.
const routeCard='For finding Sal the best route to Voltara.';
const routesOpen=()=>fuelPlan.winner!==null&&fuelPlan.best===null;
const routeThanks=()=>fuelPlan.best!==null&&!S.cards.some(c=>c.why===routeCard);
function openFuel(plan){
 const practice=plan!==fuelPlan;
 say('Fuel Calculation');
 let lights=GMQFuel.count(plan),passed=plan.winner!==null,best=plan.best;
 fuelView=mountFuel(panel(),plan,roomArt.dockShip,()=>{
   save();
   const n=GMQFuel.count(plan),won=plan.winner!==null;
   if(practice||(n===lights&&won===passed&&best===plan.best))return;
   if(won&&!passed){
     creditNavigation();
     lines=[...lines.slice(-3),{text:'Fuel Calculation passed! '+fuelReport()}];drawLog();
   }
   lights=n;passed=won;best=plan.best;
   drawStatus();drawFurniture('nav',host.engine.roomEls.ks_nav);
 },{practice,leave:closeLook,count:()=>navigationCourse.count(),pending:()=>S.cards.some(c=>c.task==='fuel'&&c.unseen),
   tellSal:()=>!practice&&routeThanks(),thank:()=>{closeLook();thankForRoute()}});
}
function openExtraRoutes(){
 s.routesAsked=true;GMQFuel.act(fuelPlan,'more');save();
 openFuel(fuelPlan);
}
function offerRoutes(first=false){
 s.routesAsked=true;save();
 salSays('Sal says, “'+(first?'Thank you, Cadet! ':'')+
   (fuelPlan.more?'You started checking our two other routes. Do you want to keep going? You don’t have to!':
     (first?'We’re also':'We’re')+' thinking about two other routes. Do you want to help us check if they’re safe? You don’t have to!')+'”',[
   ['Yes, I’ll help',()=>present(openExtraRoutes)],
   ['No, thanks',()=>salSays('“That’s fine! They’ll be on the fuel gauge if you change your mind.”',[['Leave',()=>{}]])]]);
}
function thankForRoute(){
 salSays('Sal says, “Your '+GMQFuel.names[fuelPlan.best]+' route is better than any of ours! That’s the one we’ll use. Thank you, Cadet. Here, this is for you!”',
   [['Thank you!',()=>awardOnce(routeCard,'rare')]]);
}
function inspectFuel(){
 const d=fuelPlan,done=d.winner!==null,started=d.active!==null||d.flights.some(f=>f.attempts.length);
 const msg=done?'Fuel Calculation passed! '+fuelReport()+(routesOpen()?' You can check two more routes for Sal if you want to.':''):
   started?'Sal saved your flights. Which route leaves the most fuel in case the landing pad is busy?':fuelBrief;
 const look=[done?'Look back':started?'Keep testing':'Test routes',()=>openFuel(d),true];
 const options=!routesOpen()?[look]:[[d.more?'Keep checking routes':'Check two more routes',openExtraRoutes],...(d.more?[]:[look])];
"""


def apply(html: str) -> str:
    def patch(old, new, times=1):
        nonlocal html
        assert html.count(old) == times, (html.count(old), old[:90])
        html = html.replace(old, new)

    def swap(start, end, new):
        """Replace everything from start up to end. Both must be the only ones of their kind."""
        nonlocal html
        assert html.count(start) == 1, (html.count(start), start[:90])
        a = html.index(start)
        b = html.index(end, a)
        html = html[:a] + new + html[b:]

    # The routes and the rules.
    swap("function fuelChart(random=Math.random) {\n", "\n const names=['Coral'", CHART)
    swap(" const count=d=>d.flights.filter(f=>f.stage==='filed').length;\n const stage=d=>", " const blank=", STAGE)
    patch("return {routes,active:null,flights:routes.map(blank),choices:[],winner:null};",
          "return {routes,active:null,flights:routes.map(blank),choices:[],winner:null,more:false,finals:[],best:null};")
    patch("{cost:[53,37,46],add:35},{cost:[50,41,52],add:39}", "{cost:[53,37,46],add:35},{cost:[50,41,27],add:39}")
    swap(" function validMap(rows){\n", " const task=f=>", VALID)
    patch("   if(phase==='done')return;\n   if(action==='map')", "   if(phase==='done'){if(action==='more')d.more=true;return}\n   if(phase==='found')return;\n   if(action==='map')")
    patch("     if(phase==='choose'&&flight.stage!=='filed')d.active=v;\n",
          "     if((phase==='choose'&&v<TASK||phase==='extra'&&v>=TASK)&&flight.stage!=='filed')d.active=v;\n")
    # The first choice is only ever compared with the first three, also when a saved plan is checked again after the extra two.
    patch("       d.choices.push(v);\n       if(d.flights.some(", "       d.choices.push(v);\n       if(d.flights.slice(0,TASK).some(")
    patch("       d.winner=v;\n     }\n", """       d.winner=v;
     }
     if(phase==='better'&&flight.leg===3){
       d.finals.push(v);
       if(d.flights.some(t=>t.leg===3&&t.tank>flight.tank))return 'You can land there. Which tank has more fuel left?';
       d.best=v;
     }
""")
    patch("      !Array.isArray(d.choices))return null;\n   const recovered=start(d.routes);",
          "      !Array.isArray(d.choices)||!Array.isArray(d.finals)||typeof d.more!=='boolean')return null;\n   const recovered=start(d.routes);")
    swap("   if(d.active!==null)act(recovered,'route',d.active);\n", " return {names,fresh,example,", """   for(const pick of d.choices){
     const n=recovered.choices.length;
     act(recovered,'route',pick);
     if(recovered.choices.length===n)return null;
   }
   if(d.more)act(recovered,'more');
   if(recovered.more!==d.more||(!d.more&&recovered.flights.slice(TASK).some(f=>f.attempts.length||f.helps.length)))return null;
   if(d.active!==null)act(recovered,'route',d.active);
   if(recovered.active!==d.active)return null;
   for(const pick of d.finals){
     const n=recovered.finals.length;
     act(recovered,'route',pick);
     if(recovered.finals.length===n)return null;
   }
   return recovered.winner===d.winner&&recovered.best===d.best?recovered:null;
 }
""")
    patch(" return {names,fresh,example,validMap,restore,need,stopped,count,stage,numeric,act};",
          " return {names,fresh,example,validMap,restore,need,stopped,count,tally,chosen,stage,numeric,act};")

    # The desk.
    patch("M.count(d)+' of 5 tested'", "M.tally(d)", 2)
    patch("   if(action==='collect'||action==='exit'){options.leave();return}\n   const prev=M.stage(d)",
          "   if(action==='collect'||action==='exit'){options.leave();return}\n   if(action==='sal'){options.thank();return}\n   const prev=M.stage(d)")
    swap(" function flightList(p,phase){\n   const best=phase==='best'", " function scene(p,phase,i,r,f,stops){\n", LIST)
    patch("mark:'What should Sal write in the flight log?'};", "mark:d.more?'Is this route safe?':'What should Sal write in the flight log?'};")
    patch("button(controls,'decision',mark?landed:'Yes','decide',true);", "button(controls,'decision',mark?d.more?'Safe':landed:'Yes','decide',true);")
    patch("button(controls,'decision',mark?shortage:'No','decide',false);", "button(controls,'decision',mark?d.more?'Not safe':shortage:'No','decide',false);")
    patch("options.practice?'Practice':'Fuel Calculation';\n   el(head,'strong','fuelName',where);",
          "options.practice?'Practice':d.more?'Extra routes':'Fuel Calculation';\n   el(head,'strong','fuelName',where);")

    # The room. Sal keeps the best route the child has found.
    patch(" const w=fuelPlan.winner;\n return w===null?'Sal saved your flight plan.'", " const w=GMQFuel.chosen(fuelPlan);\n return w===null?'Sal saved your flight plan.'")
    patch(" if(count===5)return 'All five routes tested.", " if(count===3)return 'All three routes tested.")
    patch("count+' of 5 routes tested. '", "count+' of 3 routes tested. '")
    swap("function inspectFuel(){\n", " if(done){\n   const replay=GMQFuel.restore(s.fuelPractice);\n", DESK)
    patch("s.fuelPractice=resume?replay:GMQFuel.fresh();save();open(s.fuelPractice);", "s.fuelPractice=resume?replay:GMQFuel.fresh();save();openFuel(s.fuelPractice);")
    patch("'Try all five routes. Which one leaves the most fuel when you land?'", "'Try all three routes. Which one leaves the most fuel when you land?'")
    patch("return {routes:d.flights.length,route:d.winner,", "return {routes:GMQFuel.count(d),route:d.winner,")

    # Marc, 28 December: "Rare is fine."
    patch("function awardOnce(why){\n", "function awardOnce(why,kind=null){\n")
    patch(" if(!S.cards.some(c=>c.why===why))giveCard(null,why);", " if(!S.cards.some(c=>c.why===why))giveCard(kind,why);")

    # Sal. He asks once by himself, after the child's battle card or the next time they talk.
    patch("   const a=navigationCourse.state();\n   if(navigationCourse.count()!==3)return questions();\n",
          "   if(routeThanks())return thankForRoute();\n   const a=navigationCourse.state();\n"
          "   if(navigationCourse.count()!==3)return routesOpen()&&!s.routesAsked?offerRoutes(true):questions();\n")
    patch("   const w=fuelPlan.winner;\n   const line=w===null?fuelBrief:", "   const w=GMQFuel.chosen(fuelPlan);\n   const line=w===null?fuelBrief:")
    patch("The five little lights show how many routes you’ve checked.", "The little lights show how many routes you’ve checked.")
    patch("['Why test five routes?',", "['Why test three routes?',")
    patch("   const [cargo,scout,plan,routes,out,island]=asks;\n",
          "   if(routesOpen())asks.push(['The two extra routes',()=>offerRoutes()]);\n"
          "   const [cargo,scout,start,routes,out,island,extra]=asks,plan=extra||start;\n")
    patch("if(c.unseen||!['core','species'].includes(c.task)", """if(!c.unseen&&c.task==='fuel'&&s.room==='nav'&&routesOpen()&&!s.routesAsked){
   if(S.kisNavigation?.notice||READ.open){setTimeout(()=>this.afterCard(c),300);return}
   if(!widget&&!modal.open&&!MENU.open)offerRoutes(true);
   return;
 }
 if(c.unseen||!['core','species'].includes(c.task)""")

    # Three lights on the gauge. Two more join them if the child helps.
    patch("path('M121 172L'+[78,86,107,135,156,164][n]+' '+[158,139,128,128,139,158][n],", "path('M121 172L'+[78,86,107,135,156,164][at]+' '+[158,139,128,128,139,158][at],")
    patch("   many(5,i=>rect(80,346-24*i,82,17,", "   many(lamps,i=>rect(80,(lamps===5?346:322)-24*i,82,17,")
    patch("path('M50 52L'+(23+10*n)+' '+[43,37,32,32,37,43][n],", "path('M50 52L'+(23+10*at)+' '+[43,37,32,32,37,43][at],")
    patch("many(5,i=>rect(9+17*i,75,14,12,", "many(lamps,i=>rect((lamps===5?9:26)+17*i,75,14,12,")
    patch(" const n=GMQFuel.count(fuelPlan),ready=fuelPlan.winner!==null;\n",
          " const n=GMQFuel.count(fuelPlan),ready=fuelPlan.winner!==null,lamps=fuelPlan.more?5:3,at=Math.round(n*5/lamps);\n", 2)
    return html
