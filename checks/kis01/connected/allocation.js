// A separate trial. Legacy powerBench work is never converted into robot answers.
let powerBenchView;
const powerPlan=s.powerSwap=GMQSwap.restore(s.powerSwap)||GMQSwap.example();
function powerBenchFace(){
 const n=powerPlan.stage+Number(powerPlan.won);
 return rect(1,3,98,94,'#102741',10,'#749bbd',3)+
    rect(8,11,84,56,'#215171',7)+
    rect(25,21,50,39,'#ffbd52',11,'#ffe38e',2)+
    rect(30,28,40,23,'#0b2641',8)+
    circle(40,38,4,ice,'none')+circle(60,38,4,ice,'none')+
    many(3,i=>rect(12+i*27,76,21,10,i<n?'#91ffd6':'#455e7d',4));
}
function inspectAllocation(){
 const d=powerPlan;
 const started=d.stage||d.input||d.viewed[0]||d.attempts[0].length;
 say(d.done?'Pip, Bo and Dot are ready to work again.':
   'The big batteries won’t fit these robots. Can you swap them for smaller ones with the same power?',[
   [d.done?'Look back':started?'Keep helping':'Help the robots',()=>{
     say('Battery swap');
     powerBenchView=mountSwap(panel(),d,()=>{
       save();drawFurniture('power',host.engine.roomEls.ks_power);
     });
   },true],leave]);
}
