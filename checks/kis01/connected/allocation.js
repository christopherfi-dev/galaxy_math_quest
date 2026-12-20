// The partner bench is a guest exercise. Existing classroom and teacher routes are separate.
let powerBenchView;
const powerPlan=s.powerBench=GMQAllocation.restore(s.powerBench)||GMQAllocation.fresh();
function powerBenchFace(){
 const glow=powerPlan.done?'#80ffd4':'#468396';
 return rect(1,3,98,94,'#122544',9,glow,3)+
   rect(7,10,86,35,'#091c31',4)+
   many(4,i=>rect(11+21*i,17,14,21,['#ffc356','#67baff','#6de6ac','#ff869d'][i],3))+
   many(4,i=>rect(9,50+i*10,82,7,'#29485e',2)+rect(11,51+i*10,8,5,powerPlan.trays[i].some(Boolean)?'#ffcf60':glow,2)+
     many(4,k=>powerPlan.trays[i][k]?rect(25+16*k,51+i*10,12,5,['#ffc356','#67baff','#6de6ac','#ff869d'][k],1):''));
}
function inspectAllocation(){
 const d=powerPlan;
 say(d.done?'All four systems have power. The blocks are still in their rows.':
   'This bench has 4,460 units of power. Share them across the ship. You can work with a partner.',[
   [d.done?'Look back':d.moves.length?'Keep building':'Use the bench',()=>{
     say('Power the ship');
     powerBenchView=mountAllocation(panel(),d,()=>{
       save();drawFurniture('power',host.engine.roomEls.ks_power);
     });
   },true],leave]);
}
