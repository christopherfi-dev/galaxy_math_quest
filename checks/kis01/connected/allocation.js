// A separate trial. Legacy powerBench work is never converted into robot answers.
let powerBenchView;
const powerPlan=s.powerSwap=GMQSwap.restore(s.powerSwap)||GMQSwap.example();
const radioCrew=s.radioCrew=(powerPlan.done&&GMQRadio.restore(s.radioCrew))||GMQRadio.make();
function powerBenchFace(){
 const n=radioCrew.started?GMQRadio.count(radioCrew):powerPlan.stage+Number(powerPlan.won);
 return rect(1,3,98,94,'#102741',10,'#749bbd',3)+
    rect(8,11,84,56,'#215171',7)+
    rect(25,21,50,39,'#ffbd52',11,'#ffe38e',2)+
    rect(30,28,40,23,'#0b2641',8)+
    circle(40,38,4,ice,'none')+circle(60,38,4,ice,'none')+
    (radioCrew.started?many(5,i=>rect(8+i*17,76,14,10,radioCrew.bots[i].won?'#91ffd6':'#455e7d',4)):
     many(3,i=>rect(12+i*27,76,21,10,i<n?'#91ffd6':'#455e7d',4)));
}
function inspectAllocation(){
 const d=powerPlan;
 const started=d.stage||d.input||d.viewed[0]||d.attempts[0].length;
 say(radioCrew.reply?'You tested the radio. Earth heard you.':
   radioCrew.started?'The five robots carry your voice to Earth.':
   d.done?'The practice robots are ready. Now test the radio to Earth.':
   'The big batteries won’t fit these robots. Can you swap them for smaller ones with the same power?',[
   [radioCrew.reply?'Look back':d.done?'Radio crew':started?'Keep helping':'Help the robots',()=>{
     say('Battery swap');
     powerBenchView=mountSwap(panel(),d,()=>{
       save();drawFurniture('power',host.engine.roomEls.ks_power);
     },radioCrew);
   },true],leave]);
}
