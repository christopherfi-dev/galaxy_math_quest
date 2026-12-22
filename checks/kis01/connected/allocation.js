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
function allocationStatus(){
 const n=GMQRadio.count(radioCrew);
 if(radioCrew.reply)return 'You tested the radio. Earth heard you.';
 if(GMQRadio.live(radioCrew))return 'All five radios are ready. What will you send to Earth?';
 if(radioCrew.started&&!n)return 'All five radios are off. Can you power them so we can call Earth?';
 if(radioCrew.started)return n+' of 5 radios '+(n===1?'is':'are')+' on. Can you help the crew send a message to Earth?';
 if(powerPlan.done)return 'You got Dot’s radio working! Can you help the radio crew call Earth?';
 return 'The big batteries won’t fit these robots. Can you swap them for smaller ones with the same power?';
}
function inspectAllocation(){
 const d=powerPlan;
 const started=d.stage||d.input||d.viewed[0]||d.attempts[0].length;
 const before=allocationStatus();
 say(before,[
   [radioCrew.reply?'Look back':radioCrew.started?'Radio crew':d.done?'Back to Dot':started?'Keep helping':'Help the robots',()=>{
     say('Battery swap');
     const view=mountSwap(panel(),d,()=>{
       save();drawFurniture('power',host.engine.roomEls.ks_power);
       if(radioCrew.reply){creditPower();drawStatus()}
     },radioCrew,box=>powerFinish(box,'alloc'));
     powerBenchView={stop(){
       view.stop();powerBenchView=null;
       const now=allocationStatus();
       if(!radioCrew.reply&&now!==before)tSay(now);
     }};
   },true],leave]);
}
